package com.app.service;

import com.app.dto.SlotDtos.SlotRequest;
import com.app.dto.SlotDtos.SlotResponse;
import com.app.model.Doctor;
import com.app.model.Slot;
import com.app.repository.DoctorRepository;
import com.app.repository.SlotRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SlotService {

    private final SlotRepository slots;
    private final DoctorRepository doctors;

    public SlotService(SlotRepository slots, DoctorRepository doctors) {
        this.slots = slots;
        this.doctors = doctors;
    }

    public SlotResponse addSlot(String doctorEmail, SlotRequest request) {
        Doctor doctor = findDoctor(doctorEmail);

        if (!request.endTime().isAfter(request.startTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "End must be after start");
        }
        if (slots.existsByDoctorAndStartTimeLessThanAndEndTimeGreaterThan(
                doctor, request.endTime(), request.startTime())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Slot overlaps another slot");
        }

        Slot slot = new Slot();
        slot.setDoctor(doctor);
        slot.setStartTime(request.startTime());
        slot.setEndTime(request.endTime());
        return toResponse(slots.save(slot));
    }

    public List<SlotResponse> getMySlots(String doctorEmail) {
        return slots.findByDoctorOrderByStartTime(findDoctor(doctorEmail)).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<SlotResponse> getFreeSlots(Long doctorId) {
        return slots.findByDoctorIdAndBookedFalseAndStartTimeAfterOrderByStartTime(
                        doctorId, java.time.LocalDateTime.now()).stream()
                .map(this::toResponse)
                .toList();
    }

    private Doctor findDoctor(String email) {
        return doctors.findByUserEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Doctor profile not found"));
    }

    private SlotResponse toResponse(Slot s) {
        return new SlotResponse(s.getId(), s.getStartTime(), s.getEndTime(), s.isBooked());
    }
}