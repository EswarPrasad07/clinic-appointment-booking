package com.app.dto;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class AppointmentDtos {

    public record BookRequest(@NotNull Long slotId) {
    }

    public record DoctorAppointmentResponse(Long id, String patientName,
                                            LocalDateTime startTime, String status) {
    }

    public record AppointmentResponse(Long id, String doctorName, String specialization,
                                      LocalDateTime startTime, String status) {
    }
}