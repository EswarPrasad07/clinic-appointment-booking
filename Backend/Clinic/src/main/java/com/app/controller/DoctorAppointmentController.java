package com.app.controller;

import com.app.dto.AppointmentDtos.DoctorAppointmentResponse;
import com.app.service.AppointmentService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/doctor/appointments")
public class DoctorAppointmentController {

    private final AppointmentService service;

    public DoctorAppointmentController(AppointmentService service) {
        this.service = service;
    }

    @GetMapping
    public List<DoctorAppointmentResponse> getMine(Principal principal) {
        return service.getForDoctor(principal.getName());
    }

    @PutMapping("/{id}/complete")
    public void complete(Principal principal, @PathVariable("id") Long id) {
        service.complete(principal.getName(), id);
    }
}