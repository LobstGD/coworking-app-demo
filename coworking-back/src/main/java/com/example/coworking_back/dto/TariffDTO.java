package com.example.coworking_back.dto;

import lombok.Data;

@Data
public class TariffDTO {

    private String name;
    private String type;
    private String price;

    private String description;

}
