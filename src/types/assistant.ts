export interface AssistantToolCall {
  id?: string;
  name?: string;
  status?: string;
  arguments?: Record<string, unknown>;
  result?: unknown;
  [key: string]: unknown;
}

export interface AssistantChatMessage {
  id?: string;
  role?: 'user' | 'assistant' | 'system' | string;
  content?: string;
  tool_calls?: AssistantToolCall[];
  toolCalls?: AssistantToolCall[];
  created_at?: string;
  [key: string]: unknown;
}

export interface Conversation {
  id: string;
  title?: string;
  messages?: AssistantChatMessage[];
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface CreateConversationInput {
  message: string;
}export interface Conversation {
  conversation_id: string;
  title?: string;
  created_at?: string;
  updated_at?: string;
  last_message?: string;
}

export interface ToolCall {
  name: string;
  arguments?: Record<string, unknown>;
  output?: unknown;
}

export interface AssistantMessage {
  id?: string;
  role: 'user' | 'assistant' | 'system' | string;
  content: string;
  created_at?: string;
  tool_calls?: ToolCall[];
}

export interface ConversationDetail {
  conversation_id: string;
  title?: string;
  messages: AssistantMessage[];
}

export interface StartConversationResponse {
  conversation_id: string;
  message?: AssistantMessage;
}

export interface SendAssistantMessageResponse {
  message?: AssistantMessage;
  conversation?: ConversationDetail;
}