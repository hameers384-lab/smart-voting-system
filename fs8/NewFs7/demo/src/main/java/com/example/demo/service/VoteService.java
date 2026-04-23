package com.example.demo.service;

import com.example.demo.model.Candidate;
import com.example.demo.model.User;
import com.example.demo.model.Vote;
import com.example.demo.repository.CandidateRepository;
import com.example.demo.repository.UserRepository;
import com.example.demo.repository.VoteRepository;
import com.example.demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VoteService {

    @Autowired
    private VoteRepository voteRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private JwtUtil jwtUtil;

    public String castVoteWithToken(String token, Long candidateId) {

        // Extract user from token
        String cleanToken = token.replace("Bearer ", "");
        String email = jwtUtil.extractEmail(cleanToken);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole().name().equals("ADMIN")) {
            return "Admin is not allowed to vote!";
        }

        // Prevent multiple voting
        if (user.isHasVoted()) {
            return "You have already voted!";
        }

        // Get candidate
        Candidate candidate = candidateRepository.findById(candidateId)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));

        // Increment vote
        candidate.setVoteCount(candidate.getVoteCount() + 1);

        // Mark user as voted
        user.setHasVoted(true);

        // Save vote
        voteRepository.save(new Vote(user.getId(), candidateId));
        userRepository.save(user);
        candidateRepository.save(candidate);

        return "Vote cast successfully!";
    }
}