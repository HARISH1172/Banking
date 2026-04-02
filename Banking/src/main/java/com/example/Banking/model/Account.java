package com.example.Banking.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.*;


@Entity
@Table(name = "accounts")
@Data
@Getter
@Setter
@NoArgsConstructor
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Long accountNumber;

    @NotBlank
    private String name;

    @Min(18)
    private int age;

    @Pattern(regexp = "^[6-9]\\d{9}$")
    private String mobile;

    private double balance;
}


