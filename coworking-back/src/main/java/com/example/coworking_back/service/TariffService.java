package com.example.coworking_back.service;

import com.example.coworking_back.dto.TariffDTO;
import com.example.coworking_back.model.Coworking;
import com.example.coworking_back.model.Tariff;
import com.example.coworking_back.model.Users;
import com.example.coworking_back.repository.CoworkingRepository;
import com.example.coworking_back.repository.TariffRepository;
import com.example.coworking_back.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TariffService {

    private final TariffRepository tariffRepository;
    private final CoworkingRepository coworkingRepository;
    private final UserRepository userRepository;

    private final JWTService jwtService;

    public Tariff create(TariffDTO tariffDTO, Long coworkingId, String token) {
        String username = jwtService.extractUsername(token);

        Users author = userRepository.findByUsername(username);

        Coworking coworking = coworkingRepository.findById(coworkingId).
                orElseThrow(() -> new RuntimeException("Coworking not found"));

        Tariff tariff = new Tariff();
        tariff.setAuthor(author);
        tariff.setCoworking(coworking);
        tariff.setName(tariffDTO.getName());
        tariff.setType(tariffDTO.getType());
        tariff.setPrice(tariffDTO.getPrice());
        tariff.setDescription(tariffDTO.getDescription());

        return tariffRepository.save(tariff);
    }

    public List<Tariff> getTariffByCoworkingId(Long coworkingId) {
        Coworking coworking = coworkingRepository.findById(coworkingId)
                .orElseThrow(() -> new RuntimeException("Coworking not found"));
        return tariffRepository.getTariffByCoworkingId(coworkingId);
    }
}
