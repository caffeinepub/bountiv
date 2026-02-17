import { useState, useEffect } from 'react';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { useGetStudentProfile, useCreateOrUpdateStudentProfile, useSubmitProfileForApproval } from '../../hooks/useQueries';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Badge } from '../../components/ui/badge';
import { ExperienceLevel, PortfolioItem } from '../../backend';
import { toast } from 'sonner';
import { Plus, Trash2, Save, Send } from 'lucide-react';

export default function ProfileEditor() {
  const { identity } = useCurrentUser();
  const principalId = identity?.getPrincipal().toString() || '';
  const { data: profile, isLoading } = useGetStudentProfile(principalId);
  const updateProfile = useCreateOrUpdateStudentProfile();
  const submitForApproval = useSubmitProfileForApproval();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [college, setCollege] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel | null>(null);
  const [skills, setSkills] = useState<string>('');
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [showPortfolioDialog, setShowPortfolioDialog] = useState(false);
  const [currentPortfolioItem, setCurrentPortfolioItem] = useState<PortfolioItem>({
    title: '',
    description: '',
    url: '',
    tags: [],
  });

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setBio(profile.bio);
      setCollege(profile.college || '');
      setExperienceLevel(profile.experienceLevel || null);
      setSkills(profile.skills.map(sc => sc.category).join(', '));
      setPortfolio(profile.portfolio);
    }
  }, [profile]);

  const handleSave = async () => {
    if (!name.trim() || !bio.trim()) {
      toast.error('Name and bio are required');
      return;
    }

    try {
      const skillCategories = skills.split(',').filter(s => s.trim()).map(skill => ({
        category: skill.trim(),
        skills: [],
      }));

      await updateProfile.mutateAsync({
        name: name.trim(),
        bio: bio.trim(),
        college: college.trim() || null,
        experienceLevel,
        skills: skillCategories,
        portfolio,
      });

      toast.success('Profile saved successfully!');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save profile');
    }
  };

  const handleSubmitForApproval = async () => {
    try {
      await submitForApproval.mutateAsync();
      toast.success('Profile submitted for approval!');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to submit profile');
    }
  };

  const handleAddPortfolioItem = () => {
    if (!currentPortfolioItem.title || !currentPortfolioItem.url) {
      toast.error('Title and URL are required');
      return;
    }

    setPortfolio([...portfolio, currentPortfolioItem]);
    setCurrentPortfolioItem({ title: '', description: '', url: '', tags: [] });
    setShowPortfolioDialog(false);
    toast.success('Portfolio item added');
  };

  const handleRemovePortfolioItem = (index: number) => {
    setPortfolio(portfolio.filter((_, i) => i !== index));
    toast.success('Portfolio item removed');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const profileStatus = profile?.status;
  const isSubmitted = profileStatus && '__kind__' in profileStatus && profileStatus.__kind__ === 'submitted';
  const isApproved = profileStatus && '__kind__' in profileStatus && profileStatus.__kind__ === 'approved';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Edit Profile</h1>
          <p className="text-muted-foreground">Update your information and portfolio</p>
        </div>
        {profileStatus && (
          <Badge variant={isApproved ? 'default' : 'outline'}>
            {isApproved ? 'Approved' : isSubmitted ? 'Pending Approval' : 'Draft'}
          </Badge>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Your name, bio, and experience level</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} rows={4} placeholder="Tell us about yourself..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="college">College / University</Label>
            <Input id="college" value={college} onChange={(e) => setCollege(e.target.value)} placeholder="Optional" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">Experience Level</Label>
            <Select value={experienceLevel || ''} onValueChange={(value) => setExperienceLevel(value as ExperienceLevel)}>
              <SelectTrigger>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ExperienceLevel.beginner}>Beginner</SelectItem>
                <SelectItem value={ExperienceLevel.intermediate}>Intermediate</SelectItem>
                <SelectItem value={ExperienceLevel.advanced}>Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Input id="skills" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="e.g., Design, Development, Marketing" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Portfolio</CardTitle>
              <CardDescription>Showcase your best work</CardDescription>
            </div>
            <Dialog open={showPortfolioDialog} onOpenChange={setShowPortfolioDialog}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Item
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Portfolio Item</DialogTitle>
                  <DialogDescription>Add a project or work sample to your portfolio</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="portfolio-title">Title</Label>
                    <Input
                      id="portfolio-title"
                      value={currentPortfolioItem.title}
                      onChange={(e) => setCurrentPortfolioItem({ ...currentPortfolioItem, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="portfolio-description">Description</Label>
                    <Textarea
                      id="portfolio-description"
                      value={currentPortfolioItem.description}
                      onChange={(e) => setCurrentPortfolioItem({ ...currentPortfolioItem, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="portfolio-url">URL</Label>
                    <Input
                      id="portfolio-url"
                      type="url"
                      value={currentPortfolioItem.url}
                      onChange={(e) => setCurrentPortfolioItem({ ...currentPortfolioItem, url: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddPortfolioItem}>Add to Portfolio</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {portfolio.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No portfolio items yet. Add your first project!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {portfolio.map((item, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base">{item.title}</CardTitle>
                        <CardDescription className="text-sm mt-1">{item.description}</CardDescription>
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline mt-2 inline-block">
                          {item.url}
                        </a>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => handleRemovePortfolioItem(index)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button onClick={handleSave} disabled={updateProfile.isPending} className="gap-2">
          <Save className="h-4 w-4" />
          {updateProfile.isPending ? 'Saving...' : 'Save Profile'}
        </Button>
        {!isApproved && (
          <Button onClick={handleSubmitForApproval} disabled={submitForApproval.isPending} variant="outline" className="gap-2">
            <Send className="h-4 w-4" />
            {submitForApproval.isPending ? 'Submitting...' : 'Submit for Approval'}
          </Button>
        )}
      </div>
    </div>
  );
}
