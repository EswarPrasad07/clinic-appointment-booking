package com.app.repository;

import com.app.model.Doctor;
import com.app.model.Slot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface SlotRepository extends JpaRepository<Slot, Long> {

    List<Slot> findByDoctorAndDeletedFalseOrderByStartTime(Doctor doctor);

    Optional<Slot> findByDoctorAndStartTime(Doctor doctor, LocalDateTime startTime);

    // True if a visible slot starts before the new end and ends after the new start
    boolean existsByDoctorAndDeletedFalseAndStartTimeLessThanAndEndTimeGreaterThan(
            Doctor doctor, LocalDateTime newEnd, LocalDateTime newStart);

    // Free future slots of one doctor
    List<Slot> findByDoctorIdAndBookedFalseAndDeletedFalseAndStartTimeAfterOrderByStartTime(
            Long doctorId, LocalDateTime now);

    // Marks the slot booked only if it is still free. Returns 1 on success, 0 otherwise.
    @Modifying(clearAutomatically = true)
    @Query("update Slot s set s.booked = true where s.id = :id "
            + "and s.booked = false and s.deleted = false and s.startTime > :now")
    int claim(@Param("id") Long id, @Param("now") LocalDateTime now);

    // Hides a free slot. Its cancelled appointments stay in the database.
    @Modifying(clearAutomatically = true)
    @Query("update Slot s set s.deleted = true where s.id = :id "
            + "and s.doctor = :doctor and s.booked = false and s.deleted = false")
    int hideFreeSlot(@Param("id") Long id, @Param("doctor") Doctor doctor);
}