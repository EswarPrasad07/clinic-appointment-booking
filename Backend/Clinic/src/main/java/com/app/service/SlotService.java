package com.app.service;

import com.app.dto.SlotDtos.SlotRequest;
import com.app.dto.SlotDtos.SlotResponse;
import com.app.model.Appointment;
import com.app.model.Doctor;
import com.app.model.Slot;
import com.app.repository.AppointmentRepository;
import com.app.repository.DoctorRepository;
import com.app.repository.SlotRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SlotService {

    private final SlotRepository slots;
    private final DoctorRepository doctors;

    private final AppointmentRepository appointments;

    public SlotService(SlotRepository slots, DoctorRepository doctors,
                       AppointmentRepository appointments) {
        this.appointments = appointments;
        this.slots = slots;
        this.doctors = doctors;
    }

    public SlotResponse addSlot(String doctorEmail, SlotRequest request) {
        Doctor doctor = findDoctor(doctorEmail);

        if (!request.endTime().isAfter(request.startTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "End must be after start");
        }
        if (slots.existsByDoctorAndDeletedFalseAndStartTimeLessThanAndEndTimeGreaterThan(
                doctor, request.endTime(), request.startTime())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Slot overlaps another slot");
        }

        // A hidden slot with the same start time is brought back, not inserted twice
        Slot slot = slots.findByDoctorAndStartTime(doctor, request.startTime())
                .orElseGet(Slot::new);
        slot.setDoctor(doctor);
        slot.setStartTime(request.startTime());
        slot.setEndTime(request.endTime());
        slot.setDeleted(false);
        return toResponse(slots.save(slot));
    }

    public List<SlotResponse> getMySlots(String doctorEmail) {
        return slots.findByDoctorAndDeletedFalseOrderByStartTime(findDoctor(doctorEmail)).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<SlotResponse> getFreeSlots(Long doctorId) {
        return slots.findByDoctorIdAndBookedFalseAndDeletedFalseAndStartTimeAfterOrderByStartTime(
                        doctorId, LocalDateTime.now()).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void deleteSlot(String doctorEmail, Long slotId) {
        if (slots.hideFreeSlot(slotId, findDoctor(doctorEmail)) == 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Slot cannot be deleted");
        }
    }

    private Doctor findDoctor(String email) {
        return doctors.findByUserEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Doctor profile not found"));
    }

    private SlotResponse toResponse(Slot s) {
        String status = "FREE";
        if (s.isBooked()) {
            status = appointments.existsBySlotIdAndStatus(s.getId(), Appointment.Status.COMPLETED)
                    ? "COMPLETED" : "BOOKED";
        }
        return new SlotResponse(s.getId(), s.getStartTime(), s.getEndTime(), s.isBooked(), status);
    }
}