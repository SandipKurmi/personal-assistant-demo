import { Injectable } from '@nestjs/common';
import { CreateGraphDto } from './dto/create-graph.dto';
import { UpdateGraphDto } from './dto/update-graph.dto';
import { ChatGroq } from '@langchain/groq';
import { TavilySearch } from '@langchain/tavily';
import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import {
  StateGraph,
  MessagesAnnotation,
  MemorySaver,
  END,
} from '@langchain/langgraph';
import { ToolNode } from '@langchain/langgraph/prebuilt';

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
      },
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
      return lastMessage.tool_calls?.length > 0 ? 'tools' : '__end__';
    };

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
      { configurable: { thread_id: threadId } },
    );

    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.content;
  }
}
