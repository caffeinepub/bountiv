import { useGetPendingApprovals, useApproveStudentProfile, useRejectStudentProfile } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { useState } from 'react';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';

export default function StudentApprovals() {
  const { data: pendingProfiles = [], isLoading } = useGetPendingApprovals();
  const approveProfile = useApproveStudentProfile();
  const rejectProfile = useRejectStudentProfile();
  const [rejectReason, setRejectReason] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const handleApprove = async (studentId: string) => {
    try {
      await approveProfile.mutateAsync(studentId as any);
      toast.success('Profile approved!');
    } catch (error) {
      console.error('Approve error:', error);
      toast.error('Failed to approve profile');
    }
  };

  const handleReject = async () => {
    if (!selectedProfile || !rejectReason.trim()) {
      toast.error('Rejection reason is required');
      return;
    }

    try {
      await rejectProfile.mutateAsync({ studentId: selectedProfile as any, reason: rejectReason.trim() });
      toast.success('Profile rejected');
      setRejectReason('');
      setSelectedProfile(null);
    } catch (error) {
      console.error('Reject error:', error);
      toast.error('Failed to reject profile');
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
        <h1 className="text-3xl font-bold mb-2">Student Profile Approvals</h1>
        <p className="text-muted-foreground">Review and approve student profiles</p>
      </div>

      {pendingProfiles.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">No pending approvals</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingProfiles.map((profile) => (
            <Card key={profile.id.toString()}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle>{profile.name}</CardTitle>
                    {profile.college && <CardDescription>{profile.college}</CardDescription>}
                  </div>
                  <Badge variant="outline">Pending</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{profile.bio}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {profile.skills.map((sc, idx) => (
                    <Badge key={idx} variant="secondary">{sc.category}</Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleApprove(profile.id.toString())}
                    disabled={approveProfile.isPending}
                    className="gap-2"
                  >
                    <Check className="h-4 w-4" />
                    Approve
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="destructive"
                        onClick={() => setSelectedProfile(profile.id.toString())}
                        className="gap-2"
                      >
                        <X className="h-4 w-4" />
                        Reject
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Reject Profile</DialogTitle>
                        <DialogDescription>Provide a reason for rejecting this profile</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-2">
                        <Label htmlFor="reject-reason">Reason</Label>
                        <Textarea
                          id="reject-reason"
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          rows={4}
                          placeholder="Explain why this profile is being rejected..."
                        />
                      </div>
                      <DialogFooter>
                        <Button onClick={handleReject} disabled={rejectProfile.isPending} variant="destructive">
                          Confirm Rejection
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
