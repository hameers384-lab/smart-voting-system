package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "vote_table")
@Data
public class Vote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false)
    private Long candidateId;

    public Vote() {}

    public Vote(Long userId, Long candidateId) {
        this.userId = userId;
        this.candidateId = candidateId;
    }
}
