import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Users, Briefcase } from 'lucide-react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { createProject } from '../../lib/localProjectsState';
import { createAgencyRequest } from '../../lib/localAgencyState';
import { toast } from 'sonner';
import { Badge } from '../../components/ui/badge';

export default function CreateRequest() {
  const navigate = useNavigate();
  const { identity } = useCurrentUser();
  const [mode, setMode] = useState<'marketplace' | 'agency'>('marketplace');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [studentId, setStudentId] = useState('');

  const handleMarketplaceSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim() || !studentId.trim()) {
      toast.error('All fields are required');
      return;
    }

    if (!identity) {
      toast.error('You must be logged in');
      return;
    }

    const project = createProject({
      title: title.trim(),
      description: description.trim(),
      recruiterId: identity.getPrincipal().toString(),
      studentId: studentId.trim(),
      status: 'Offered',
    });

    toast.success('Project offer created!');
    navigate({ to: `/project/${project.id}` });
  };

  const handleAgencySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      toast.error('Title and description are required');
      return;
    }

    if (!identity) {
      toast.error('You must be logged in');
      return;
    }

    createAgencyRequest({
      title: title.trim(),
      description: description.trim(),
      recruiterId: identity.getPrincipal().toString(),
    });

    toast.success('Agency request submitted!');
    navigate({ to: '/recruiter' });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Create Request</h1>
        <p className="text-muted-foreground">Choose between direct hire or managed service</p>
      </div>

      <Tabs value={mode} onValueChange={(v) => setMode(v as 'marketplace' | 'agency')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="marketplace" className="gap-2">
            <Users className="h-4 w-4" />
            Marketplace
          </TabsTrigger>
          <TabsTrigger value="agency" className="gap-2">
            <Briefcase className="h-4 w-4" />
            Agency
          </TabsTrigger>
        </TabsList>

        <TabsContent value="marketplace">
          <Card>
            <CardHeader>
              <CardTitle>Direct Hire</CardTitle>
              <CardDescription>Hire a specific student directly for your project</CardDescription>
              <Badge variant="outline" className="w-fit">MVP: Local storage only</Badge>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleMarketplaceSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="marketplace-title">Project Title</Label>
                  <Input
                    id="marketplace-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Website Redesign"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marketplace-description">Description</Label>
                  <Textarea
                    id="marketplace-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    placeholder="Describe your project requirements..."
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="student-id">Student Principal ID</Label>
                  <Input
                    id="student-id"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="Paste the student's principal ID"
                  />
                  <p className="text-xs text-muted-foreground">
                    Find students on the Browse page and copy their principal ID from the profile URL
                  </p>
                </div>

                <Button type="submit" className="w-full">Create Direct Hire Offer</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agency">
          <Card>
            <CardHeader>
              <CardTitle>Managed Service Request</CardTitle>
              <CardDescription>Let BOUNTIV assign vetted students and manage your project</CardDescription>
              <Badge variant="outline" className="w-fit">MVP: Local storage only</Badge>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAgencySubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="agency-title">Project Title</Label>
                  <Input
                    id="agency-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Mobile App Development"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="agency-description">Requirements</Label>
                  <Textarea
                    id="agency-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={6}
                    placeholder="Describe your project requirements, timeline, and budget..."
                  />
                </div>

                <Button type="submit" className="w-full">Submit Agency Request</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
