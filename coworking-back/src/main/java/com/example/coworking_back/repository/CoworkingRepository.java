package com.example.coworking_back.repository;

import com.example.coworking_back.model.Coworking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CoworkingRepository extends JpaRepository<Coworking, Long> {
    List<Coworking> findByAuthorId(Integer id);
    Coworking findByName(String name);
}
