package com.WhatsApp.WhatsApp_clone.Repository;

import com.WhatsApp.WhatsApp_clone.Entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository
        extends JpaRepository<Message, Long> {
}
