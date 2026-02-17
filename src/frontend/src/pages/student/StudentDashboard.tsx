import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { User, DollarSign, Briefcase, ArrowRight } from 'lucide-react';
import { getLocalProjects } from '../../lib/localProjectsState';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { identity } = useCurrentUser();
  const projects = identity ? getLocalProjects().filter(p => p.studentId === identity.getPrincipal().toString()) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Student Dashboard</h1>
        <p className="text-muted-foreground">Manage your profile, projects, and earnings</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: '/student/profile' })}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Profile</CardTitle>
              <User className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Update your skills, portfolio, and experience</p>
            <Button variant="outline" size="sm" className="gap-2">
              Edit Profile <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: '/student/credits' })}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Skill Credits</CardTitle>
              <DollarSign className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">View your balance and transaction history</p>
            <Button variant="outline" size="sm" className="gap-2">
              View Credits <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Active Projects</CardTitle>
              <Briefcase className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold mb-1">{projects.length}</p>
            <p className="text-sm text-muted-foreground">Projects in progress</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
          <CardDescription>View and manage your active and completed projects</CardDescription>
        </CardHeader>
        <CardContent>
          {projects.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No projects yet</p>
              <p className="text-sm text-muted-foreground">Complete your profile to start receiving project offers</p>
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
