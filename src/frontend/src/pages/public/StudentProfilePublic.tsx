import { useParams } from '@tanstack/react-router';
import { useGetStudentProfile } from '../../hooks/useQueries';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, ExternalLink, GraduationCap, Award } from 'lucide-react';
import { ExperienceLevel } from '../../backend';

export default function StudentProfilePublic() {
  const { principalId } = useParams({ from: '/profile/$principalId' });
  const { identity } = useCurrentUser();
  const { data: profile, isLoading } = useGetStudentProfile(principalId);

  const isOwner = identity?.getPrincipal().toString() === principalId;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Profile Not Found</h2>
          <p className="text-muted-foreground mb-4">This student profile doesn't exist or hasn't been approved yet.</p>
          <Button onClick={() => window.history.back()}>Go Back</Button>
        </div>
      </div>
    );
  }

  const getExperienceLevelLabel = (level: ExperienceLevel | undefined) => {
    if (!level) return 'Not specified';
    return level.charAt(0).toUpperCase() + level.slice(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl mx-auto py-8 px-4 space-y-6">
        <Button variant="ghost" onClick={() => window.history.back()} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl mb-2">{profile.name}</CardTitle>
                {profile.college && (
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <GraduationCap className="h-4 w-4" />
                    <span>{profile.college}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {getExperienceLevelLabel(profile.experienceLevel)}
                  </Badge>
                </div>
              </div>
              {isOwner && (
                <Button onClick={() => window.location.href = '/student/profile'}>
                  Edit Profile
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">{profile.bio}</p>
          </CardContent>
        </Card>

        {profile.skills.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skillCategory, index) => (
                  <Badge key={index} variant="secondary">
                    {skillCategory.category}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {profile.portfolio.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Portfolio</CardTitle>
              <CardDescription>Projects and work samples</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profile.portfolio.map((item, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">{item.title}</CardTitle>
                          <CardDescription className="mt-2">{item.description}</CardDescription>
                        </div>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline flex items-center gap-1"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
