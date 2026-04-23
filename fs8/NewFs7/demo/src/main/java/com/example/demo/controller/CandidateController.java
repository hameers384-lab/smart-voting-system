package com.example.demo.controller;

import com.example.demo.model.Candidate;
import com.example.demo.service.CandidateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/candidates")
@CrossOrigin("*")
public class CandidateController {

    @Autowired
    private CandidateService candidateService;

    //  Add candidate (Admin use)
    @PostMapping
    public ResponseEntity<Candidate> addCandidate(@RequestBody Candidate candidate) {
        return ResponseEntity.ok(candidateService.addCandidate(candidate));
    }

    //  Get all candidates
    @GetMapping
    public ResponseEntity<List<Candidate>> getAllCandidates() {
        return ResponseEntity.ok(candidateService.getAllCandidates());
    }

    //  Get candidate by ID
    @GetMapping("/{id}")
    public ResponseEntity<Candidate> getCandidate(@PathVariable long id) {
        return candidateService.getCandidateById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete candidate (Admin)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCandidate(@PathVariable long id) {
        candidateService.deleteCandidate(id);
        return ResponseEntity.noContent().build();
    }

    //  Results API (IMPORTANT)
    @GetMapping("/results")
    public ResponseEntity<List<Candidate>> getResults() {
        return ResponseEntity.ok(candidateService.getAllCandidates());
    }
}