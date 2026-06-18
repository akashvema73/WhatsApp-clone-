package com.WhatsApp.WhatsApp_clone.WebSocket;

import com.WhatsApp.WhatsApp_clone.dto.MessageDto;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class ChatMessageController {

    @MessageMapping("/send")
    @SendTo("/topic/messages")
    public MessageDto send(MessageDto message) {
        return message;
    }
}
