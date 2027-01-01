package com.helpdesk.service;

import com.helpdesk.entity.Ticket;
import com.helpdesk.repository.TicketRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TicketServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    private TicketService ticketService;

    @BeforeEach
    void setUp() {
        ticketService = new TicketService(ticketRepository);
    }

    @Test
    void findAllReturnsRepositoryTickets() {
        Ticket ticket = new Ticket();
        when(ticketRepository.findAll()).thenReturn(List.of(ticket));

        assertThat(ticketService.findAll()).containsExactly(ticket);
        verify(ticketRepository).findAll();
    }

    @Test
    void findByIdReturnsTicketWhenPresent() {
        Ticket ticket = new Ticket();
        when(ticketRepository.findById(1L)).thenReturn(Optional.of(ticket));

        assertThat(ticketService.findById(1L)).isSameAs(ticket);
    }

    @Test
    void findByIdThrowsNotFoundWhenMissing() {
        when(ticketRepository.findById(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> ticketService.findById(1L))
                .isInstanceOf(ResponseStatusException.class)
                .hasMessageContaining("Ticket not found");
    }

    @Test
    void createClearsClientSuppliedIdBeforeSaving() {
        Ticket ticket = new Ticket();
        ticket.setTicketId(99L);
        when(ticketRepository.save(ticket)).thenReturn(ticket);

        ticketService.create(ticket);

        assertThat(ticket.getTicketId()).isNull();
        verify(ticketRepository).save(ticket);
    }

    @Test
    void deleteLoadsAndDeletesExistingTicket() {
        Ticket ticket = new Ticket();
        when(ticketRepository.findById(1L)).thenReturn(Optional.of(ticket));

        ticketService.delete(1L);

        verify(ticketRepository).delete(ticket);
    }
}
