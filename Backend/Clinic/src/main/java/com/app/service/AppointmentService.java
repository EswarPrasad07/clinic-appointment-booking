package com.app.service;

import com.app.dto.AppointmentDtos.AppointmentResponse;
import com.app.dto.AppointmentDtos.DoctorAppointmentResponse;
import com.app.model.Appointment;
import com.app.model.User;
import com.app.repository.AppointmentRepository;
import com.app.repository.SlotRepository;
import com.app.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointments;
    private final SlotRepository slots;
    private final UserRepository users;

    public AppointmentService(AppointmentRepository appointments,
                              SlotRepository slots,
                              UserRepository users) {
        this.appointments = appointments;
        this.slots = slots;
        this.users = users;
    }

    @Transactional
    public AppointmentResponse book(String email, Long slotId) {
        if (slots.claim(slotId, LocalDateTime.now()) == 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Slot is not available");
        }
        User patient = users.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setSlot(slots.findById(slotId).orElseThrow());
        return toResponse(appointments.save(appointment));
    }

    public List<AppointmentResponse> getMine(String email) {
        return appointments.findByPatientEmailOrderBySlotStartTimeDesc(email).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void cancel(String email, Long id) {
        // Looking up by email too means patients can't cancel each other's bookings
        Appointment appointment = appointments.findByIdAndPatientEmail(id, email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (!appointment.getSlot().getStartTime().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Visit time has passed");
        }
        if (appointments.markCancelled(id) == 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Already cancelled or completed");
        }
        // Free the slot. The change is saved when the transaction ends.
        appointments.findById(id).orElseThrow().getSlot().setBooked(false);
    }

    public List<DoctorAppointmentResponse> getForDoctor(String email) {
        return appointments.findBySlotDoctorUserEmailOrderBySlotStartTime(email).stream()
                .map(a -> new DoctorAppointmentResponse(a.getId(), a.getPatient().getName(),
                        a.getSlot().getStartTime(), a.getStatus().name()))
                .toList();
    }

    @Transactional
    public void complete(String email, Long id) {
        // A doctor can only complete their own appointments
        Appointment appointment = appointments.findByIdAndSlotDoctorUserEmail(id, email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));

        if (appointment.getSlot().getStartTime().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Visit has not started yet");
        }
        if (appointments.markCompleted(id) == 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Already cancelled or completed");
        }
    }

    private AppointmentResponse toResponse(Appointment a) {
        var slot = a.getSlot();
        var doctor = slot.getDoctor();
        return new AppointmentResponse(a.getId(), doctor.getUser().getName(),
                doctor.getSpecialization(), slot.getStartTime(), a.getStatus().name());
    }
}