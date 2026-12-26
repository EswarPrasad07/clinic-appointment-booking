package com.app.service;

import com.app.dto.AddDoctorRequest;
import com.app.dto.DoctorResponse;
import com.app.model.Doctor;
import com.app.model.User;
import com.app.repository.DoctorRepository;
import com.app.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder encoder;

    public DoctorService(DoctorRepository doctorRepository,
                         UserRepository userRepository,
                         PasswordEncoder encoder) {
        this.doctorRepository = doctorRepository;
        this.userRepository = userRepository;
        this.encoder = encoder;
    }

    public List<DoctorResponse> getAllDoctors() {
        return doctorRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    // Saves both rows, or neither if something fails
    @Transactional
    public DoctorResponse addDoctor(AddDoctorRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        }

        User user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPasswordHash(encoder.encode(request.password()));
        user.setRole(User.Role.DOCTOR);
        userRepository.save(user);

        Doctor doctor = new Doctor();
        doctor.setUser(user);
        doctor.setSpecialization(request.specialization());
        doctor.setFee(request.fee());
        doctorRepository.save(doctor);
       

        return toResponse(doctor);
    }

    private DoctorResponse toResponse(Doctor d) {
        return new DoctorResponse(
                d.getId(),
                d.getUser().getName(),
                d.getSpecialization(),
                d.getFee());
    }
}