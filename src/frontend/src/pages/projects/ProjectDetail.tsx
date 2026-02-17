import { useParams } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { getProjectById } from '../../lib/localProjectsState';
import ProjectChat from '../../components/chat/ProjectChat';

export default function ProjectDetail() {
  const { projectId } = useParams({ from: '/project/$projectId' });
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
        <p className="text-muted-foreground mb-4">This project doesn't exist.</p>
        <Button onClick={() => window.history.back()}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => window.history.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{project.title}</CardTitle>
              <CardDescription className="mt-2">{project.description}</CardDescription>
            </div>
            <Badge>{project.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Recruiter ID:</span>
              <p className="font-mono text-xs mt-1">{project.recruiterId}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Student ID:</span>
              <p className="font-mono text-xs mt-1">{project.studentId}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Project Chat</CardTitle>
          <CardDescription>Communicate with your project partner</CardDescription>
          <Badge variant="outline" className="w-fit">MVP: Local storage only</Badge>
        </CardHeader>
        <CardContent>
          <ProjectChat projectId={projectId} />
        </CardContent>
      </Card>
    </div>
  );
}
