package com.example.coworking_back.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Tariff {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type;
    private String price;

    private String description;

    @ManyToOne
    @JoinColumn(name = "coworking_id")
    @JsonBackReference(value = "coworking_tariffs")
    private Coworking coworking;

    @ManyToOne
    @JoinColumn(name = "author_id")
    @JsonBackReference(value = "author_tariffs")
    private Users author;

}
