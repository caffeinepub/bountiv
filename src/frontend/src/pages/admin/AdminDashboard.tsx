import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { FileText, Users, Briefcase, MessageSquare, DollarSign, Shield, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const adminSections = [
    { title: 'Student Approvals', description: 'Review and approve student profiles', icon: FileText, path: '/admin/student-approvals' },
    { title: 'User Approvals', description: 'Manage user access and permissions', icon: Users, path: '/admin/user-approvals' },
    { title: 'Agency Requests', description: 'Assign students to managed projects', icon: Briefcase, path: '/admin/agency-requests' },
    { title: 'Chat Monitor', description: 'View project conversations', icon: MessageSquare, path: '/admin/chat-monitor' },
    { title: 'Credits Monitor', description: 'Track skill credits transactions', icon: DollarSign, path: '/admin/credits-monitor' },
    { title: 'Disputes', description: 'Handle project disputes', icon: Shield, path: '/admin/disputes' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Manage the BOUNTIV platform</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminSections.map((section) => (
          <Card key={section.path} className="hover:border-primary/50 transition-colors cursor-pointer" onClick={() => navigate({ to: section.path })}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{section.title}</CardTitle>
                <section.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" size="sm" className="gap-2 w-full">
                Open <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
