import { useState, useEffect } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Send } from 'lucide-react';
import { getMessages, addMessage } from '../../lib/localChatStore';

export default function ProjectChat({ projectId }: { projectId: string }) {
  const { identity } = useCurrentUser();
  const [messages, setMessages] = useState(getMessages(projectId));
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setMessages(getMessages(projectId));
    }, 2000);

    return () => clearInterval(interval);
  }, [projectId]);

  const handleSend = () => {
    if (!newMessage.trim() || !identity) return;

    addMessage(projectId, {
      sender: identity.getPrincipal().toString(),
      content: newMessage.trim(),
      timestamp: Date.now(),
    });

    setNewMessage('');
    setMessages(getMessages(projectId));
  };

  return (
    <div className="space-y-4">
      <ScrollArea className="h-[400px] border rounded-lg p-4">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            No messages yet. Start the conversation!
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg, idx) => {
              const isOwn = identity?.getPrincipal().toString() === msg.sender;
              return (
                <div key={idx} className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] rounded-lg p-3 ${isOwn ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </ScrollArea>

      <div className="flex gap-2">
        <Input
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <Button onClick={handleSend} size="icon">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
