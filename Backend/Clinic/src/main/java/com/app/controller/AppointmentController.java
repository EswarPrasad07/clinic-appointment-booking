package com.app.controller;

import com.app.dto.AppointmentDtos.AppointmentResponse;
import com.app.dto.AppointmentDtos.BookRequest;
import com.app.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/patient/appointments")
public class AppointmentController {

    private final AppointmentService service;

    public AppointmentController(AppointmentService service) {
        this.service = service;
    }

    @PostMapping
    public AppointmentResponse book(Principal principal, @Valid @RequestBody BookRequest request) {
        return service.book(principal.getName(), request.slotId());
    }

    @GetMapping
    public List<AppointmentResponse> getMine(Principal principal) {
        return service.getMine(principal.getName());
    }

    @PutMapping("/{id}/cancel")
    public void cancel(Principal principal, @PathVariable("id") Long id) {
        service.cancel(principal.getName(), id);
    }
}