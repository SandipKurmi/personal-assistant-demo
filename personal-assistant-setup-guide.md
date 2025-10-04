# Coders Gyan Personal Assistant - Complete Implementation Guide

## 🚀 Project Overview

A modern, real-time personal assistant application built with **React + shadcn/ui** frontend and **NestJS + LangGraph** backend. Features intelligent conversation flow with web search capabilities, calendar integration, and beautiful UI with real-time WebSocket communication.

## ✨ Features

- 🎨 **Modern UI**: Beautiful chat interface with shadcn/ui components
- 🤖 **AI-Powered**: Groq LLM integration for intelligent responses
- 🔍 **Web Search**: Tavily integration for real-time web search
- 📅 **Calendar**: Mock calendar events integration
- 💬 **Real-time Chat**: WebSocket communication with typing indicators
- 🎯 **LangGraph**: Advanced conversation flow with tool orchestration
- 🎭 **Professional Design**: Coders Gyan branding with responsive layout

## 🏗️ Architecture Overview

```
┌─────────────────┐    WebSocket    ┌─────────────────┐
│   React Frontend │ ◄──────────────► │ NestJS Backend  │
│   (Port 5173)    │                 │   (Port 3001)   │
│                 │                 │                 │
│ ┌─────────────┐ │                 │ ┌─────────────┐ │
│ │ shadcn/ui   │ │                 │ │ LangGraph   │ │
│ │ Components  │ │                 │ │ Service     │ │
│ └─────────────┘ │                 │ └─────────────┘ │
│                 │                 │                 │
│ ┌─────────────┐ │                 │ ┌─────────────┐ │
│ │ Socket.io   │ │                 │ │ ChatGateway │ │
│ │ Client      │ │                 │ │ (WebSocket) │ │
│ └─────────────┘ │                 │ └─────────────┘ │
└─────────────────┘                 └─────────────────┘
                                              │
                                              ▼
                                    ┌─────────────────┐
                                    │   External APIs │
                                    │                 │
                                    │ • Groq LLM     │
                                    │ • Tavily Search │
                                    │ • Calendar API  │
                                    └─────────────────┘
```

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **shadcn/ui** for beautiful components
- **Tailwind CSS** for styling
- **Socket.io Client** for real-time communication
- **Lucide React** for icons

### Backend
- **NestJS** framework
- **LangGraph** for conversation flow
- **Socket.io** for WebSocket communication
- **Groq** for LLM integration
- **Tavily** for web search
- **TypeScript** for type safety

## 🚀 Quick Setup

### Prerequisites
```bash
Node.js 18+
npm or yarn
```

### 1. Clone and Setup
```bash
git clone <your-repo>
cd personal-assistant-demo
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file:
```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
PORT=3001
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Start Development Servers
```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend
cd frontend
npm start
```

Visit: http://localhost:5173

## 🔧 How It Works

### Communication Flow

1. **User Input**: User types a message in the React frontend
2. **WebSocket Emission**: Frontend sends message via Socket.io to backend
3. **LangGraph Processing**: Backend processes message through LangGraph workflow
4. **Tool Execution**: If needed, calls external APIs (Groq, Tavily, Calendar)
5. **Response**: Backend sends AI response back to frontend via WebSocket
6. **UI Update**: Frontend displays response with smooth animations

### LangGraph Workflow

```mermaid
graph TD
    A[User Message] --> B[LLM Node]
    B --> C{Needs Tools?}
    C -->|Yes| D[Tool Node]
    C -->|No| E[End]
    D --> F[Execute Tool]
    F --> G[Web Search/Calendar]
    G --> B
```

## 🧩 Core Components

### Frontend Architecture

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   └── Chat.tsx      # Main chat component
├── hooks/
│   └── useChat.ts    # WebSocket logic
└── lib/
    └── utils.ts      # Utility functions
```

### Backend Architecture

```
src/
├── chat/
│   ├── chat.gateway.ts    # WebSocket gateway
│   └── chat.module.ts     # Chat module
├── graph/
│   └── graph.service.ts   # LangGraph implementation
└── main.ts               # App entry point
```

## 🎨 Frontend Features

### Chat Interface
- **Header**: Compact Coders Gyan branding with connection status
- **Messages**: Bubble-style chat with timestamps
- **Input**: Rounded input with send button
- **Animations**: Smooth scrolling and typing indicators
- **Responsive**: Works on desktop and mobile

### Real-time Features
- **Connection Status**: Shows connected/disconnected badge
- **Typing Indicators**: Animated dots when AI is thinking
- **Auto-scroll**: Messages automatically scroll to bottom
- **Send Button State**: Shows spinner when sending

### UI Components (shadcn/ui)
```typescript
// Key components used
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
```

## 🤖 Backend Features

### LangGraph Service
- **State Management**: Maintains conversation context
- **Tool Orchestration**: Dynamically calls appropriate tools
- **Memory**: Persistent conversation history per thread
- **Error Handling**: Graceful error recovery

### WebSocket Gateway
- **Real-time Communication**: Instant message delivery
- **Event Handling**: Manages typing states and errors
- **CORS Configuration**: Properly configured for frontend

### Available Tools
1. **Web Search**: Tavily API for current information
2. **Calendar Events**: Mock calendar functionality
3. **Extensible**: Easy to add new tools

## 📁 Project Structure

```
personal-assistant-demo/
├── frontend/                 # React + Vite app
│   ├── src/
│   │   ├── components/       # UI components
│   │   │   ├── ui/          # shadcn/ui components
│   │   │   └── Chat.tsx     # Main chat interface
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useChat.ts   # WebSocket management
│   │   └── lib/             # Utilities
│   ├── tailwind.config.js   # Tailwind configuration
│   └── tsconfig.json        # TypeScript config
├── backend/                 # NestJS application
│   ├── src/
│   │   ├── chat/           # WebSocket module
│   │   │   ├── chat.gateway.ts
│   │   │   └── chat.module.ts
│   │   ├── graph/          # LangGraph service
│   │   │   └── graph.service.ts
│   │   └── main.ts         # App bootstrap
│   └── .env               # Environment variables
└── README.md              # This documentation
```

## 🔧 Key Implementation Details

### Environment Setup
```env
# backend/.env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
PORT=3001
```

### Frontend WebSocket Hook
```typescript
// src/hooks/useChat.ts
export const useChat = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);

    newSocket.on('connect', () => setIsConnected(true));
    newSocket.on('message', (data: Message) => {
      setMessages(prev => [...prev, data]);
    });
    newSocket.on('typing', (typing: boolean) => {
      setIsTyping(typing);
    });

    return () => newSocket.close();
  }, []);

  const sendMessage = (message: string) => {
    if (socket && message.trim()) {
      const userMessage: Message = {
        content: message,
        sender: 'user',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, userMessage]);
      socket.emit('sendMessage', {
        message,
        threadId: '1',
      });
    }
  };

  return { messages, sendMessage, isTyping, isConnected };
};
```

### Backend LangGraph Service
```typescript
// src/graph/graph.service.ts
@Injectable()
export class GraphService {
  private graph: any;
  private memory = new MemorySaver();

  constructor() {
    this.initializeGraph();
  }

  private initializeGraph() {
    const llm = new ChatGroq({
      model: 'openai/gpt-oss-120b',
      temperature: 0,
    });

    // Tools setup
    const webSearchTool = new TavilySearch({
      maxResults: 5,
      topic: 'general',
    });

    const calendarTool = tool(
      async () => {
        return JSON.stringify({
          events: [
            { title: 'Meeting with John', date: '2025-10-03' },
            { title: 'Meeting with Jane', date: '2025-10-04' },
          ],
        });
      },
      {
        name: 'get-calendar-events',
        description: 'Get calendar events',
        schema: z.object({
          query: z.string().describe('Calendar query'),
        }),
      }
    );

    const tools = [webSearchTool, calendarTool];
    const toolNode = new ToolNode(tools);
    const llmWithTools = llm.bindTools(tools);

    // Graph nodes
    const callModel = async (state: any) => {
      const response = await llmWithTools.invoke(state.messages);
      return { messages: [response] };
    };

    const shouldContinue = (state: any): string => {
      const lastMessage = state.messages[state.messages.length - 1];
      return lastMessage.tool_calls?.length > 0 ? 'tools' : '__end__';
    };

    // Build graph
    this.graph = new StateGraph(MessagesAnnotation)
      .addNode('llm', callModel)
      .addNode('tools', toolNode)
      .addEdge('__start__', 'llm')
      .addEdge('tools', 'llm')
      .addConditionalEdges('llm', shouldContinue, {
        __end__: END,
        tools: 'tools',
      })
      .compile({ checkpointer: this.memory });
  }

  async processMessage(message: string, threadId: string) {
    const result = await this.graph.invoke(
      { messages: [{ role: 'user', content: message }] },
      { configurable: { thread_id: threadId } }
    );
    
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.content;
  }
}
```

### WebSocket Gateway
```typescript
// src/chat/chat.gateway.ts
@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway {
  constructor(private readonly graphService: GraphService) {}

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() data: { message: string; threadId: string },
    @ConnectedSocket() client: Socket,
  ) {
    try {
      client.emit('typing', true);
      
      const response = await this.graphService.processMessage(
        data.message,
        data.threadId,
      );
      
      client.emit('typing', false);
      client.emit('message', {
        content: response,
        sender: 'assistant',
        timestamp: new Date(),
      });
    } catch (error) {
      client.emit('typing', false);
      client.emit('error', { message: 'Failed to process message' });
    }
  }
}
```

## 🎨 UI Design Philosophy

### Modern Chat Interface
- **Bubble Design**: Messages appear in chat bubbles
- **Color Coding**: User messages (blue) vs AI messages (white)
- **Timestamps**: Each message shows send time
- **Responsive Layout**: Works on all screen sizes

### Branding
- **Coders Gyan Logo**: Professional branding in header
- **Color Scheme**: Blue accent with neutral grays
- **Typography**: Clean, readable fonts
- **Spacing**: Generous whitespace for better UX

### Animations
- **Typing Indicators**: Bouncing dots animation
- **Smooth Scrolling**: Auto-scroll to new messages
- **Button States**: Loading states for send button
- **Hover Effects**: Interactive elements have hover states

## 🔄 Real-time Communication

### WebSocket Events
```typescript
// Frontend to Backend
socket.emit('sendMessage', {
  message: 'Hello AI!',
  threadId: '1'
});

// Backend to Frontend
socket.emit('typing', true);           // Show typing indicator
socket.emit('message', messageData);   // Send AI response
socket.emit('error', errorData);       // Handle errors
```

### Connection Management
- **Auto-reconnect**: Handles connection drops
- **Status Display**: Shows connection state to user
- **Error Handling**: Graceful error recovery
- **Message Queuing**: Handles offline messages

## 🧪 Testing the Application

### Basic Tests
1. **Connection**: Check if "Connected" badge appears
2. **Simple Chat**: Send "Hello" and get response
3. **Web Search**: Ask "What's the weather today?"
4. **Calendar**: Ask "What are my meetings?"
5. **Conversation**: Test multi-turn conversations

### Advanced Features
1. **Typing Indicators**: Watch animated dots during AI thinking
2. **Auto-scroll**: Send multiple messages, check auto-scroll
3. **Error Handling**: Disconnect network, test error states
4. **Mobile Response**: Test on different screen sizes

## 🚀 Deployment

### Frontend (Vite)
```bash
npm run build
# Deploy dist/ folder to Vercel, Netlify, etc.
```

### Backend (NestJS)
```bash
npm run build
# Deploy to Railway, Heroku, AWS, etc.
```

### Environment Variables
- Set GROQ_API_KEY and TAVILY_API_KEY in production
- Update CORS origins for production domains
- Configure WebSocket URLs for production

## 🔧 Customization

### Adding New Tools
1. Create tool function in `graph.service.ts`
2. Add to tools array
3. Test with relevant queries

### UI Modifications
1. Update `Chat.tsx` for layout changes
2. Modify Tailwind classes for styling
3. Add new shadcn/ui components as needed

### Extending Features
- **User Authentication**: Add login system
- **Message History**: Persist conversations
- **File Upload**: Support document chat
- **Voice Input**: Add speech recognition
- **Multi-language**: i18n support

## 📚 Learning Resources

- **LangGraph**: [Official Documentation](https://langchain-ai.github.io/langgraph/)
- **NestJS**: [Getting Started](https://nestjs.com/)
- **shadcn/ui**: [Component Library](https://ui.shadcn.com/)
- **Socket.io**: [Real-time Communication](https://socket.io/)
- **Groq**: [AI LLM API](https://groq.com/)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by [Coders Gyan](https://codersgyan.com)**

*Happy coding! 🚀*
TAVILY_API_KEY=your_tavily_api_key
PORT=3001
```

### Step 5: Create Graph Service

**File: `backend/src/graph/graph.service.ts`**

```typescript
import { Injectable } from "@nestjs/common";
import { ChatGroq } from "@langchain/groq";
import { TavilySearch } from "@langchain/tavily";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import {
  StateGraph,
  MessagesAnnotation,
  MemorySaver,
  END,
} from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";

@Injectable()
export class GraphService {
  private graph: any;
  private memory = new MemorySaver();

  constructor() {
    this.initializeGraph();
  }

  private initializeGraph() {
    const llm = new ChatGroq({
      model: "openai/gpt-oss-120b",
      temperature: 0,
    });

    const webSearchTool = new TavilySearch({
      maxResults: 5,
      topic: "general",
    });

    const calendarTool = tool(
      async () => {
        return JSON.stringify({
          events: [
            { title: "Meeting with John", date: "2025-10-03" },
            { title: "Meeting with Jane", date: "2025-10-04" },
          ],
        });
      },
      {
        name: "get-calendar-events",
        description: "Get calendar events",
        schema: z.object({
          query: z.string().describe("Calendar query"),
        }),
      }
    );

    const tools = [webSearchTool, calendarTool];
    const toolNode = new ToolNode(tools);
    const llmWithTools = llm.bindTools(tools);

    const callModel = async (state: any) => {
      const response = await llmWithTools.invoke(state.messages);
      return { messages: [response] };
    };

    const shouldContinue = (state: any): string => {
      const lastMessage = state.messages[state.messages.length - 1];
      return lastMessage.tool_calls?.length > 0 ? "tools" : "__end__";
    };

    this.graph = new StateGraph(MessagesAnnotation)
      .addNode("llm", callModel)
      .addNode("tools", toolNode)
      .addEdge("__start__", "llm")
      .addEdge("tools", "llm")
      .addConditionalEdges("llm", shouldContinue, {
        __end__: END,
        tools: "tools",
      })
      .compile({ checkpointer: this.memory });
  }

  async processMessage(message: string, threadId: string) {
    const result = await this.graph.invoke(
      { messages: [{ role: "user", content: message }] },
      { configurable: { thread_id: threadId } }
    );

    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.content;
  }
}
```

### Step 6: Create Chat Gateway (WebSocket)

**File: `backend/src/chat/chat.gateway.ts`**

```typescript
import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { GraphService } from "../graph/graph.service";

@WebSocketGateway({
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly graphService: GraphService) {}

  @SubscribeMessage("sendMessage")
  async handleMessage(
    @MessageBody() data: { message: string; threadId: string },
    @ConnectedSocket() client: Socket
  ) {
    try {
      client.emit("typing", true);

      const response = await this.graphService.processMessage(
        data.message,
        data.threadId
      );

      client.emit("typing", false);
      client.emit("message", {
        content: response,
        sender: "assistant",
        timestamp: new Date(),
      });
    } catch (error) {
      client.emit("typing", false);
      client.emit("error", { message: "Failed to process message" });
    }
  }
}
```

### Step 7: Create Chat Module

**File: `backend/src/chat/chat.module.ts`**

```typescript
import { Module } from "@nestjs/common";
import { ChatGateway } from "./chat.gateway";
import { GraphService } from "../graph/graph.service";

@Module({
  providers: [ChatGateway, GraphService],
})
export class ChatModule {}
```

### Step 8: Update App Module

**File: `backend/src/app.module.ts`**

```typescript
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ChatModule } from "./chat/chat.module";

@Module({
  imports: [ConfigModule.forRoot(), ChatModule],
})
export class AppModule {}
```

### Step 9: Update Main File

**File: `backend/src/main.ts`**

```typescript
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  });
  await app.listen(3001);
  console.log("Backend running on http://localhost:3001");
}
bootstrap();
```

## Frontend Implementation

### Step 10: Create Chat Hook

**File: `frontend/src/hooks/useChat.ts`**

```typescript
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

    return () => newSocket.close();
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
```

### Step 11: Create Chat Component

**File: `frontend/src/components/Chat.tsx`**

```typescript
import React, { useState } from "react";
import { useChat } from "../hooks/useChat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Send, Loader2 } from "lucide-react";

const Chat: React.FC = () => {
  const [inputValue, setInputValue] = useState("");
  const { messages, sendMessage, isTyping, isConnected } = useChat();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
    setInputValue("");
  };

  return (
    <div className="h-screen flex flex-col p-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold">Personal Assistant</h1>
        <Badge variant={isConnected ? "default" : "destructive"}>
          {isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </div>

      {/* Chat Messages */}
      <Card className="flex-1 mb-4">
        <CardContent className="p-4 h-full overflow-auto">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] p-3 rounded-lg ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground ml-auto"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted p-3 rounded-lg flex items-center space-x-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Assistant is typing...</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex space-x-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          disabled={!isConnected}
          className="flex-1"
        />
        <Button
          type="submit"
          disabled={!isConnected || !inputValue.trim()}
          size="icon"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
};

export default Chat;
```

### Step 12: Update App Component

**File: `frontend/src/App.tsx`**

```typescript
import React from "react";
import Chat from "./components/Chat";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Chat />
    </div>
  );
}

export default App;
```

### Step 13: Update Global CSS

**File: `frontend/src/index.css`**

````css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 210 40% 98%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 212.7 26.8% 83.9%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

## Running the Project

### Step 14: Start Backend
```bash
cd backend
npm run start:dev
````

### Step 15: Start Frontend

```bash
cd frontend
npm start
```

Your chat application will be available at:

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## Quick Test

1. Open http://localhost:3000
2. Type "Hello" and press Send
3. Try "Search for latest AI news"
4. Try "What are my calendar events?"

The assistant will use your LangGraph setup to process messages and call tools when needed!
