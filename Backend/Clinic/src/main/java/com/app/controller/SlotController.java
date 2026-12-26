package com.app.controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import com.app.dto.SlotDtos.SlotRequest;
import com.app.dto.SlotDtos.SlotResponse;
import com.app.service.SlotService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/doctor/slots")
public class SlotController {

    private final SlotService slotService;

    public SlotController(SlotService slotService) {
        this.slotService = slotService;
    }

    // principal is the logged-in email, taken from the token
    @PostMapping
    public SlotResponse addSlot(Principal principal, @Valid @RequestBody SlotRequest request) {
        return slotService.addSlot(principal.getName(), request);
    }

    @GetMapping
    public List<SlotResponse> getMySlots(Principal principal) {
        return slotService.getMySlots(principal.getName());
    }
    @DeleteMapping("/{id}")
    public void deleteSlot(Principal principal, @PathVariable("id") Long id) {
        slotService.deleteSlot(principal.getName(), id);
    }
}