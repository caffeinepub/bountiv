import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { useState } from 'react';
import { getAgencyRequests, assignStudentToRequest } from '../../lib/localAgencyState';
import { useListAllStudentProfiles } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { UserPlus } from 'lucide-react';

export default function AgencyRequestsAdmin() {
  const requests = getAgencyRequests();
  const { data: students = [] } = useListAllStudentProfiles();
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<string>('');

  const handleAssign = () => {
    if (!selectedRequest || !selectedStudent) {
      toast.error('Please select a student');
      return;
    }

    assignStudentToRequest(selectedRequest, selectedStudent);
    toast.success('Student assigned to request!');
    setSelectedRequest(null);
    setSelectedStudent('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Agency Requests</h1>
        <p className="text-muted-foreground">Assign students to managed service requests</p>
        <Badge variant="outline" className="mt-2">MVP: Local storage only</Badge>
      </div>

      {requests.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">No agency requests</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <Card key={request.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{request.title}</CardTitle>
                    <CardDescription className="mt-2">{request.description}</CardDescription>
                  </div>
                  <Badge>{request.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                {request.status === 'Submitted' && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button onClick={() => setSelectedRequest(request.id)} className="gap-2">
                        <UserPlus className="h-4 w-4" />
                        Assign Student
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Assign Student</DialogTitle>
                        <DialogDescription>Select a student to assign to this request</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-2">
                        <Label htmlFor="student-select">Student</Label>
                        <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                          <SelectTrigger id="student-select">
                            <SelectValue placeholder="Select a student" />
                          </SelectTrigger>
                          <SelectContent>
                            {students.map((student) => (
                              <SelectItem key={student.id.toString()} value={student.id.toString()}>
                                {student.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <DialogFooter>
                        <Button onClick={handleAssign}>Assign</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
                {request.assignedStudentId && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Assigned to: <span className="font-mono text-xs">{request.assignedStudentId}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
