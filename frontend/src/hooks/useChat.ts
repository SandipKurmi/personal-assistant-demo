import { useState, useEffect } from "react";
import { io, Socket } from "socket.io-client";

interface Message {
  content: string;
  sender: "user" | "assistant";
  timestamp: Date;
}

export const useChat = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = io("http://localhost:3001");
    setSocket(newSocket);

    newSocket.on("connect", () => setIsConnected(true));
    newSocket.on("disconnect", () => setIsConnected(false));

    newSocket.on("message", (data: Message) => {
      setMessages((prev) => [...prev, data]);
    });

    newSocket.on("typing", (typing: boolean) => {
      setIsTyping(typing);
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const sendMessage = (message: string) => {
    if (socket && message.trim()) {
      const userMessage: Message = {
        content: message,
        sender: "user",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      socket.emit("sendMessage", {
        message,
        threadId: "1",
      });
    }
  };

  return {
    messages,
    sendMessage,
    isTyping,
    isConnected,
  };
};
