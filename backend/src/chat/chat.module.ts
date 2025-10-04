import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatGateway } from './chat.gateway';
import { GraphService } from 'src/graph/graph.service';

@Module({
  providers: [ChatGateway, ChatService, GraphService],
})
export class ChatModule {}
