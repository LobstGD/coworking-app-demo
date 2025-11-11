package com.example.coworking_back.repository;

import com.example.coworking_back.model.Tariff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TariffRepository extends JpaRepository<Tariff, Long> {
    List<Tariff> getTariffByCoworkingId(Long coworkingId);
}
