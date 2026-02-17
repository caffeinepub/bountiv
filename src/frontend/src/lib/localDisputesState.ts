export type DisputeStatus = 'Open' | 'In Review' | 'Resolved' | 'Closed';

export interface Dispute {
  id: string;
  projectId: string;
  reporterId: string;
  description: string;
  status: DisputeStatus;
  notes: string[];
  createdAt: number;
}

const STORAGE_KEY = 'bountiv_disputes';

export function getDisputes(): Dispute[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function createDispute(data: Omit<Dispute, 'id' | 'status' | 'notes' | 'createdAt'>): Dispute {
  const disputes = getDisputes();
  const newDispute: Dispute = {
    ...data,
    id: `dispute_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    status: 'Open',
    notes: [],
    createdAt: Date.now(),
  };
  disputes.push(newDispute);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(disputes));
  return newDispute;
}

export function updateDisputeStatus(disputeId: string, status: DisputeStatus): void {
  const disputes = getDisputes();
  const index = disputes.findIndex(d => d.id === disputeId);
  if (index !== -1) {
    disputes[index].status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(disputes));
  }
}

export function addDisputeNote(disputeId: string, note: string): void {
  const disputes = getDisputes();
  const index = disputes.findIndex(d => d.id === disputeId);
  if (index !== -1) {
    disputes[index].notes.push(note);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(disputes));
  }
}
