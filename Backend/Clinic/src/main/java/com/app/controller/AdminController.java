package com.app.controller;

import com.app.dto.AddDoctorRequest;
import com.app.dto.DoctorResponse;
import com.app.service.DoctorService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// SecurityConfig allows only ADMIN to call /api/admin/**
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final DoctorService doctorService;

    public AdminController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @PostMapping("/doctors")
    public DoctorResponse addDoctor(@Valid @RequestBody AddDoctorRequest request) {
        return doctorService.addDoctor(request);
    }
}