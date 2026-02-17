import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ScrollArea } from '../../components/ui/scroll-area';
import { getLocalProjects } from '../../lib/localProjectsState';
import { getMessages } from '../../lib/localChatStore';
import { MessageSquare } from 'lucide-react';

export default function ChatMonitor() {
  const projects = getLocalProjects();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Chat Monitor</h1>
        <p className="text-muted-foreground">View project conversations (read-only)</p>
        <Badge variant="outline" className="mt-2">MVP: Local storage only</Badge>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No projects with conversations</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {projects.map((project) => {
            const messages = getMessages(project.id);
            return (
              <Card key={project.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <CardDescription>{messages.length} messages</CardDescription>
                </CardHeader>
                <CardContent>
                  {messages.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No messages yet</p>
                  ) : (
                    <ScrollArea className="h-[200px] border rounded-lg p-3">
                      <div className="space-y-2">
                        {messages.map((msg, idx) => (
                          <div key={idx} className="text-sm">
                            <p className="font-mono text-xs text-muted-foreground">{msg.sender}</p>
                            <p>{msg.content}</p>
                            <p className="text-xs text-muted-foreground">{new Date(msg.timestamp).toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
