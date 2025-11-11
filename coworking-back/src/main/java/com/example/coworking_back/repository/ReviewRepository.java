package com.example.coworking_back.repository;

import com.example.coworking_back.model.Reviews;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Reviews, Long> {
    List<Reviews> getReviewByCoworkingId(Long coworkingId);
}
