export interface ChatMessage {
  sender: string;
  content: string;
  timestamp: number;
}

const CHAT_KEY_PREFIX = 'bountiv_chat_';

export function getMessages(projectId: string): ChatMessage[] {
  try {
    const data = localStorage.getItem(`${CHAT_KEY_PREFIX}${projectId}`);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addMessage(projectId: string, message: ChatMessage): void {
  const messages = getMessages(projectId);
  messages.push(message);
  localStorage.setItem(`${CHAT_KEY_PREFIX}${projectId}`, JSON.stringify(messages));
}
