package com.app.dto;

import java.math.BigDecimal;

// What the API sends out. It leaves out the password hash and email.
public record DoctorResponse(Long id, String name, String specialization, BigDecimal fee) {
}