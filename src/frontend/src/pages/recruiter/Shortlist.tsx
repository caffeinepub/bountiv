import { useNavigate } from '@tanstack/react-router';
import { useListAllStudentProfiles } from '../../hooks/useQueries';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { getShortlist, removeFromShortlist } from '../../lib/localRecruiterState';
import { Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Shortlist() {
  const navigate = useNavigate();
  const { identity } = useCurrentUser();
  const { data: allStudents = [] } = useListAllStudentProfiles();

  const recruiterId = identity?.getPrincipal().toString() || '';
  const shortlistedIds = getShortlist(recruiterId);
  const shortlistedStudents = allStudents.filter(s => shortlistedIds.includes(s.id.toString()));

  const handleRemove = (studentId: string) => {
    removeFromShortlist(recruiterId, studentId);
    toast.success('Removed from shortlist');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Shortlist</h1>
        <p className="text-muted-foreground">Your saved student profiles</p>
        <Badge variant="outline" className="mt-2">MVP: Local storage only</Badge>
      </div>

      {shortlistedStudents.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground mb-4">Your shortlist is empty</p>
            <Button onClick={() => navigate({ to: '/recruiter/browse' })}>Browse Students</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shortlistedStudents.map((student) => {
            const studentId = student.id.toString();

            return (
              <Card key={studentId} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg cursor-pointer hover:text-primary" onClick={() => navigate({ to: `/profile/${studentId}` })}>
                        {student.name}
                      </CardTitle>
                      {student.college && (
                        <CardDescription className="text-sm mt-1">{student.college}</CardDescription>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemove(studentId)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{student.bio}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {student.skills.slice(0, 3).map((sc, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {sc.category}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate({ to: `/profile/${studentId}` })}>
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
