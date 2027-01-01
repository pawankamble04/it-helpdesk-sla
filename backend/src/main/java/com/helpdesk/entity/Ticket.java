package com.helpdesk.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "tickets")
@Getter @Setter @NoArgsConstructor
public class Ticket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ticket_id")
    private Long ticketId;

    @Column(name = "ticket_number", nullable = false, unique = true, updatable = false)
    private UUID ticketNumber;

    @Column(name = "requester_email", nullable = false)
    private String requesterEmail;

    @Column(name = "issue_category", nullable = false)
    private String issueCategory;

    @Column(name = "issue_description", nullable = false, columnDefinition = "TEXT")
    private String issueDescription;

    @Column(nullable = false)
    private String priority;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_agent_id")
    private User assignedAgent;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "first_response_at")
    private LocalDateTime firstResponseAt;

    @Column(name = "resolution_deadline")
    private LocalDateTime resolutionDeadline;

    @Column(name = "resolution_status", nullable = false)
    private String resolutionStatus;

    @PrePersist
    void initializeDefaults() {
        if (ticketNumber == null) ticketNumber = UUID.randomUUID();
        if (createdAt == null) createdAt = LocalDateTime.now();
        if (resolutionStatus == null) resolutionStatus = "OPEN";
    }
}
