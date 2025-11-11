package com.example.coworking_back.controller;

import com.example.coworking_back.dto.TariffDTO;
import com.example.coworking_back.model.Tariff;
import com.example.coworking_back.service.TariffService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tariff")
@RequiredArgsConstructor
public class TariffController {

    private final TariffService tariffService;

    @PostMapping("/create/{coworkingId}")
    public Tariff create(
            @RequestBody TariffDTO tariffDTO,
            @PathVariable Long coworkingId,
            @RequestHeader("Authorization") String authHeader
    ) {
        String token = authHeader.replace("Bearer ", "");

        return tariffService.create(tariffDTO, coworkingId, token);
    }

    @GetMapping("/get/{coworkingId}")
    public List<Tariff> getTariffByCoworkingId(
            @PathVariable Long coworkingId
    ) {
        return tariffService.getTariffByCoworkingId(coworkingId);
    }
}
