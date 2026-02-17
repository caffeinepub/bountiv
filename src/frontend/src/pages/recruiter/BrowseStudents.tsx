import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useListAllStudentProfiles } from '../../hooks/useQueries';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Search, Star, StarOff } from 'lucide-react';
import { addToShortlist, removeFromShortlist, isInShortlist } from '../../lib/localRecruiterState';
import { useCurrentUser } from '../../hooks/useCurrentUser';
import { toast } from 'sonner';

export default function BrowseStudents() {
  const navigate = useNavigate();
  const { identity } = useCurrentUser();
  const { data: students = [], isLoading } = useListAllStudentProfiles();
  const [searchText, setSearchText] = useState('');

  const filteredStudents = students.filter(student => {
    if (!searchText) return true;
    const search = searchText.toLowerCase();
    return (
      student.name.toLowerCase().includes(search) ||
      student.bio.toLowerCase().includes(search) ||
      student.skills.some(sc => sc.category.toLowerCase().includes(search))
    );
  });

  const handleToggleShortlist = (studentId: string) => {
    if (!identity) return;
    const recruiterId = identity.getPrincipal().toString();

    if (isInShortlist(recruiterId, studentId)) {
      removeFromShortlist(recruiterId, studentId);
      toast.success('Removed from shortlist');
    } else {
      addToShortlist(recruiterId, studentId);
      toast.success('Added to shortlist');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Browse Students</h1>
        <p className="text-muted-foreground">Find talented students for your projects</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by name, skills, or bio..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="pl-10"
        />
      </div>

      {filteredStudents.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No students found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => {
            const studentId = student.id.toString();
            const inShortlist = identity ? isInShortlist(identity.getPrincipal().toString(), studentId) : false;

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
                      onClick={() => handleToggleShortlist(studentId)}
                    >
                      {inShortlist ? (
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ) : (
                        <StarOff className="h-5 w-5" />
                      )}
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
                    {student.skills.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{student.skills.length - 3}
                      </Badge>
                    )}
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
