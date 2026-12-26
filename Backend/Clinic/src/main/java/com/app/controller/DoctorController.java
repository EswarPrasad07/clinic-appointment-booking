package com.app.controller;

import com.app.dto.DoctorResponse;
import com.app.dto.SlotDtos.SlotResponse;
import com.app.service.DoctorService;
import com.app.service.SlotService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorService doctorService;
    private final SlotService slotService;

    public DoctorController(DoctorService doctorService, SlotService slotService) {
        this.doctorService = doctorService;
        this.slotService = slotService;
    }

    @GetMapping
    public List<DoctorResponse> getAllDoctors() {
        return doctorService.getAllDoctors();
    }

    @GetMapping("/{id}/slots")
    public List<SlotResponse> getFreeSlots(@PathVariable("id") Long id) {
        return slotService.getFreeSlots(id);
    }
}