export type AgencyRequestStatus = 'Submitted' | 'In Review' | 'Assigned' | 'In Progress' | 'Delivered' | 'Closed';

export interface AgencyRequest {
  id: string;
  title: string;
  description: string;
  recruiterId: string;
  status: AgencyRequestStatus;
  assignedStudentId?: string;
  createdAt: number;
}

const STORAGE_KEY = 'bountiv_agency_requests';

export function getAgencyRequests(): AgencyRequest[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function createAgencyRequest(data: Omit<AgencyRequest, 'id' | 'status' | 'createdAt'>): AgencyRequest {
  const requests = getAgencyRequests();
  const newRequest: AgencyRequest = {
    ...data,
    id: `agency_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    status: 'Submitted',
    createdAt: Date.now(),
  };
  requests.push(newRequest);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  return newRequest;
}

export function assignStudentToRequest(requestId: string, studentId: string): void {
  const requests = getAgencyRequests();
  const index = requests.findIndex(r => r.id === requestId);
  if (index !== -1) {
    requests[index].assignedStudentId = studentId;
    requests[index].status = 'Assigned';
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  }
}
