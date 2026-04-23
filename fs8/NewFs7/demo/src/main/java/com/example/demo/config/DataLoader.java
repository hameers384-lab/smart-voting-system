package com.example.demo.config;

import com.example.demo.model.Candidate;
import com.example.demo.model.Role;
import com.example.demo.model.User;
import com.example.demo.repository.CandidateRepository;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {

            // 👤 Create Users
            createUser("admin@example.com", "Admin123!", "System Administrator", Role.ADMIN);
            createUser("user@example.com", "User123!", "Sample User", Role.USER);

            // 🗳 Create Candidates
            createCandidates();

            System.out.println("✅ Voting system data seeded!");
        }
    }

    private User createUser(String email, String pass, String name, Role role) {
        User u = new User();
        u.setEmail(email);
        u.setPassword(passwordEncoder.encode(pass));
        u.setName(name);
        u.setMobile(email.contains("admin") ? 1234567890L : 9876543210L);
        u.setRole(role);
        u.setHasVoted(false);
        return userRepository.save(u);
    }

    private void createCandidates() {
        saveCandidate("Narendra Modi", "BJP");
        saveCandidate("Rahul Gandhi", "INC");
        saveCandidate("Arvind Kejriwal", "AAP");
        saveCandidate("Mamata Banerjee", "TMC");
    }

    private void saveCandidate(String name, String party) {
        Candidate c = new Candidate();
        c.setName(name);
        c.setParty(party);
        c.setVoteCount(0);

        candidateRepository.save(c);
    }
}