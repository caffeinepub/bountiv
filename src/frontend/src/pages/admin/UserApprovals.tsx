import { useListApprovals, useSetApproval } from '../../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ApprovalStatus } from '../../backend';
import { toast } from 'sonner';
import { Check, X } from 'lucide-react';

export default function UserApprovals() {
  const { data: approvals = [], isLoading } = useListApprovals();
  const setApproval = useSetApproval();

  const handleSetApproval = async (user: string, status: ApprovalStatus) => {
    try {
      await setApproval.mutateAsync({ user: user as any, status });
      toast.success(`User ${status === ApprovalStatus.approved ? 'approved' : 'rejected'}`);
    } catch (error) {
      console.error('Set approval error:', error);
      toast.error('Failed to update approval status');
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
        <h1 className="text-3xl font-bold mb-2">User Approvals</h1>
        <p className="text-muted-foreground">Manage user access and permissions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          {approvals.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No users found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Principal ID</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {approvals.map((approval) => (
                  <TableRow key={approval.principal.toString()}>
                    <TableCell className="font-mono text-xs">{approval.principal.toString()}</TableCell>
                    <TableCell>
                      <Badge variant={approval.status === ApprovalStatus.approved ? 'default' : approval.status === ApprovalStatus.pending ? 'outline' : 'destructive'}>
                        {approval.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        {approval.status !== ApprovalStatus.approved && (
                          <Button
                            size="sm"
                            onClick={() => handleSetApproval(approval.principal.toString(), ApprovalStatus.approved)}
                            disabled={setApproval.isPending}
                            className="gap-1"
                          >
                            <Check className="h-3 w-3" />
                            Approve
                          </Button>
                        )}
                        {approval.status !== ApprovalStatus.rejected && (
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleSetApproval(approval.principal.toString(), ApprovalStatus.rejected)}
                            disabled={setApproval.isPending}
                            className="gap-1"
                          >
                            <X className="h-3 w-3" />
                            Reject
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
