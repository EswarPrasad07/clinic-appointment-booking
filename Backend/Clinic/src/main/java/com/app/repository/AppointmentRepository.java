package com.app.repository;

import com.app.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByPatientEmailOrderBySlotStartTimeDesc(String email);

    Optional<Appointment> findByIdAndPatientEmail(Long id, String email);

    List<Appointment> findBySlotDoctorUserEmailOrderBySlotStartTime(String email);

    Optional<Appointment> findByIdAndSlotDoctorUserEmail(Long id, String email);

    @Modifying(clearAutomatically = true)
    @Query("update Appointment a set a.status = com.app.model.Appointment.Status.COMPLETED "
            + "where a.id = :id and a.status = com.app.model.Appointment.Status.BOOKED")
    int markCompleted(@Param("id") Long id);

    // Changes BOOKED to CANCELLED once, even if Cancel is clicked twice
    @Modifying(clearAutomatically = true)
    @Query("update Appointment a set a.status = com.app.model.Appointment.Status.CANCELLED "
            + "where a.id = :id and a.status = com.app.model.Appointment.Status.BOOKED")
    int markCancelled(@Param("id") Long id);
    boolean existsBySlotIdAndStatus(Long slotId, Appointment.Status status);
}