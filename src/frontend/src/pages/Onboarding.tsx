import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useSaveCallerUserProfile, useRequestApproval } from '../hooks/useQueries';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { AccountType } from '../backend';
import { toast } from 'sonner';
import { GraduationCap, Building2 } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [accountType, setAccountType] = useState<'student' | 'recruiter'>('student');
  const saveProfile = useSaveCallerUserProfile();
  const requestApproval = useRequestApproval();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    try {
      await saveProfile.mutateAsync({
        name: name.trim(),
        accountType: accountType === 'student' ? AccountType.student : AccountType.recruiter,
      });

      await requestApproval.mutateAsync();

      toast.success('Profile created successfully!');

      if (accountType === 'student') {
        navigate({ to: '/student' });
      } else {
        navigate({ to: '/recruiter' });
      }
    } catch (error) {
      console.error('Onboarding error:', error);
      toast.error('Failed to create profile. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <img src="/assets/generated/bountiv-logo.dim_512x256.png" alt="BOUNTIV" className="h-12 w-auto mx-auto mb-4" />
          <CardTitle className="text-3xl">Welcome to BOUNTIV</CardTitle>
          <CardDescription className="text-base">Let's set up your profile to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-3">
              <Label>I am a...</Label>
              <RadioGroup value={accountType} onValueChange={(value) => setAccountType(value as 'student' | 'recruiter')}>
                <Card className={`cursor-pointer transition-all ${accountType === 'student' ? 'border-primary border-2' : 'border'}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      <RadioGroupItem value="student" id="student" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="student" className="cursor-pointer flex items-center gap-2 text-lg font-semibold">
                          <GraduationCap className="h-5 w-5" />
                          Student / Freelancer
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          Showcase your skills, build your portfolio, and get hired for projects
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card className={`cursor-pointer transition-all ${accountType === 'recruiter' ? 'border-primary border-2' : 'border'}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                      <RadioGroupItem value="recruiter" id="recruiter" className="mt-1" />
                      <div className="flex-1">
                        <Label htmlFor="recruiter" className="cursor-pointer flex items-center gap-2 text-lg font-semibold">
                          <Building2 className="h-5 w-5" />
                          Recruiter / Business
                        </Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          Find talented students, hire directly, or request managed services
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </RadioGroup>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={saveProfile.isPending}>
              {saveProfile.isPending ? 'Creating Profile...' : 'Continue'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
