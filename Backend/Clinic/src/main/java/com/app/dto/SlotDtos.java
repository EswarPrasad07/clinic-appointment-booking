package com.app.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class SlotDtos {

    public record SlotRequest(
            @NotNull @Future LocalDateTime startTime,
            @NotNull @Future LocalDateTime endTime) {
    }

    public record SlotResponse(Long id, LocalDateTime startTime, LocalDateTime endTime,
            boolean booked, String status) {
}
}