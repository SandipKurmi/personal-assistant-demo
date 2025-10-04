import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { GraphService } from '../graph/graph.service';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class ChatGateway {
  @WebSocketServer()
  server: Server;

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
