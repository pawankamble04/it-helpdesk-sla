package com.helpdesk.service;

import com.helpdesk.entity.Ticket;
import com.helpdesk.repository.TicketRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Objects;

@Service
@Transactional(readOnly = true)
public class TicketService {
    private static final String TICKET_NOT_FOUND_MESSAGE = "Ticket not found";

    private final TicketRepository ticketRepository;

    public TicketService(TicketRepository ticketRepository) {
        this.ticketRepository = ticketRepository;
    }

    public List<Ticket> findAll() {
        return ticketRepository.findAll();
    }

    public Ticket findById(Long id) {
        return ticketRepository.findById(Objects.requireNonNull(id, "id must not be null"))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        TICKET_NOT_FOUND_MESSAGE));
    }

    @Transactional
    public Ticket create(Ticket ticket) {
        Ticket newTicket = Objects.requireNonNull(ticket, "ticket must not be null");
        newTicket.setTicketId(null);
        return ticketRepository.save(newTicket);
    }

    @Transactional
    public Ticket update(Long id, Ticket input) {
        Ticket ticket = Objects.requireNonNull(findById(id), "ticket must not be null");
        copyEditableFields(input, ticket);
        return ticketRepository.save(ticket);
    }

    @Transactional
    public void delete(Long id) {
        ticketRepository.delete(Objects.requireNonNull(findById(id), "ticket must not be null"));
    }

    private void copyEditableFields(Ticket source, Ticket target) {
        target.setRequesterEmail(source.getRequesterEmail());
        target.setIssueCategory(source.getIssueCategory());
        target.setIssueDescription(source.getIssueDescription());
        target.setPriority(source.getPriority());
        target.setAssignedAgent(source.getAssignedAgent());
        target.setFirstResponseAt(source.getFirstResponseAt());
        target.setResolutionDeadline(source.getResolutionDeadline());
        target.setResolutionStatus(source.getResolutionStatus());
    }
}
