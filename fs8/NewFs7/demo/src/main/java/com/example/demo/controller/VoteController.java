package com.example.demo.controller;

import com.example.demo.service.VoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vote")
public class VoteController {

    @Autowired
    private VoteService voteService;

    @PostMapping
    public ResponseEntity<?> vote(
            @RequestHeader("Authorization") String token,
            @RequestParam Long candidateId) {

        String response = voteService.castVoteWithToken(token, candidateId);
        return ResponseEntity.ok(response);
    }
}