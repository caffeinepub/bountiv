import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useState } from 'react';
import { getDisputes, updateDisputeStatus, addDisputeNote, DisputeStatus } from '../../lib/localDisputesState';
import { toast } from 'sonner';
import { Shield } from 'lucide-react';

export default function Disputes() {
  const disputes = getDisputes();
  const [selectedDispute, setSelectedDispute] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<DisputeStatus>('Open');
  const [note, setNote] = useState('');

  const handleUpdateStatus = () => {
    if (!selectedDispute) return;
    updateDisputeStatus(selectedDispute, newStatus);
    toast.success('Dispute status updated');
    setSelectedDispute(null);
  };

  const handleAddNote = () => {
    if (!selectedDispute || !note.trim()) {
      toast.error('Note cannot be empty');
      return;
    }
    addDisputeNote(selectedDispute, note.trim());
    toast.success('Note added');
    setNote('');
    setSelectedDispute(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Disputes</h1>
        <p className="text-muted-foreground">Manage project disputes and resolutions</p>
        <Badge variant="outline" className="mt-2">MVP: Local storage only</Badge>
      </div>

      {disputes.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No disputes reported</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {disputes.map((dispute) => (
            <Card key={dispute.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">Dispute #{dispute.id.slice(-8)}</CardTitle>
                    <CardDescription className="mt-2">{dispute.description}</CardDescription>
                  </div>
                  <Badge>{dispute.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-sm">
                    <span className="text-muted-foreground">Project ID:</span>
                    <p className="font-mono text-xs mt-1">{dispute.projectId}</p>
                  </div>
                  {dispute.notes.length > 0 && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Notes:</span>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        {dispute.notes.map((note, idx) => (
                          <li key={idx} className="text-xs">{note}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" onClick={() => setSelectedDispute(dispute.id)}>
                          Update Status
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Update Dispute Status</DialogTitle>
                          <DialogDescription>Change the status of this dispute</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-2">
                          <Label htmlFor="status-select">New Status</Label>
                          <Select value={newStatus} onValueChange={(v) => setNewStatus(v as DisputeStatus)}>
                            <SelectTrigger id="status-select">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Open">Open</SelectItem>
                              <SelectItem value="In Review">In Review</SelectItem>
                              <SelectItem value="Resolved">Resolved</SelectItem>
                              <SelectItem value="Closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <DialogFooter>
                          <Button onClick={handleUpdateStatus}>Update</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline" onClick={() => setSelectedDispute(dispute.id)}>
                          Add Note
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Note</DialogTitle>
                          <DialogDescription>Add an internal note to this dispute</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-2">
                          <Label htmlFor="note-textarea">Note</Label>
                          <Textarea
                            id="note-textarea"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows={4}
                            placeholder="Enter your note..."
                          />
                        </div>
                        <DialogFooter>
                          <Button onClick={handleAddNote}>Add Note</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
