import { useNavigate } from '@tanstack/react-router';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, Briefcase, FileText, ArrowRight } from 'lucide-react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { getLocalProjects } from '../../lib/localProjectsState';

export default function RecruiterDashboard() {
  const navigate = useNavigate();
  const { identity } = useCurrentUser();
  const projects = identity ? getLocalProjects().filter(p => p.recruiterId === identity.getPrincipal().toString()) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Recruiter Dashboard</h1>
        <p className="text-muted-foreground">Find talent and manage your projects</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: '/recruiter/browse' })}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Browse Students</CardTitle>
              <Users className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Search and filter talented students</p>
            <Button variant="outline" size="sm" className="gap-2">
              Browse Now <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: '/recruiter/shortlist' })}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Shortlist</CardTitle>
              <Briefcase className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">View your saved student profiles</p>
            <Button variant="outline" size="sm" className="gap-2">
              View Shortlist <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: '/recruiter/create' })}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Create Request</CardTitle>
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Start a new project or request</p>
            <Button variant="outline" size="sm" className="gap-2">
              Create <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
          <CardDescription>Active and completed projects</CardDescription>
        </CardHeader>
        <CardContent>
          {projects.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No projects yet</p>
              <Button onClick={() => navigate({ to: '/recruiter/create' })}>Create Your First Project</Button>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.map((project) => (
                <Card key={project.id} className="cursor-pointer hover:border-primary/50 transition-colors" onClick={() => navigate({ to: `/project/${project.id}` })}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-base">{project.title}</CardTitle>
                        <CardDescription className="text-sm mt-1">{project.description}</CardDescription>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">{project.status}</span>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
