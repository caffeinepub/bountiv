export type ProjectStatus = 'Draft' | 'Offered' | 'Accepted' | 'In Progress' | 'Delivered' | 'Completed' | 'Cancelled';

export interface Project {
  id: string;
  title: string;
  description: string;
  recruiterId: string;
  studentId: string;
  status: ProjectStatus;
  createdAt: number;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  status: 'Pending' | 'Submitted' | 'Accepted';
  deliveryNote?: string;
  deliveryUrl?: string;
}

const STORAGE_KEY = 'bountiv_projects';

export function getLocalProjects(): Project[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getProjectById(id: string): Project | null {
  const projects = getLocalProjects();
  return projects.find(p => p.id === id) || null;
}

export function createProject(data: Omit<Project, 'id' | 'createdAt' | 'milestones'>): Project {
  const projects = getLocalProjects();
  const newProject: Project = {
    ...data,
    id: `project_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: Date.now(),
    milestones: [],
  };
  projects.push(newProject);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>): void {
  const projects = getLocalProjects();
  const index = projects.findIndex(p => p.id === id);
  if (index !== -1) {
    projects[index] = { ...projects[index], ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }
}
