
import { Applicant, VerifiedJob, CloudNode } from './types';
import { MOCK_APPLICANTS, MOCK_JOBS } from './constants';

const KEYS = {
  JOBS: 'P360_CLOUD_JOBS',
  APPLICANTS: 'P360_CLOUD_APPLICANTS',
  ACTIVE_NODE: 'P360_ACTIVE_NODE'
};

export const DatabaseService = {
  generateNodeId: () => {
    return 'P360-NODE-' + Math.random().toString(36).substr(2, 6).toUpperCase();
  },

  getActiveNode: (): CloudNode => {
    const stored = localStorage.getItem(KEYS.ACTIVE_NODE);
    if (stored) return JSON.parse(stored);
    
    const newNode: CloudNode = {
      id: DatabaseService.generateNodeId(),
      name: 'Default Central Registry',
      lastSync: new Date().toISOString(),
      status: 'ONLINE'
    };
    localStorage.setItem(KEYS.ACTIVE_NODE, JSON.stringify(newNode));
    return newNode;
  },

  setActiveNode: (nodeId: string) => {
    const node: CloudNode = {
      id: nodeId,
      name: `Registry Node ${nodeId.split('-').pop()}`,
      lastSync: new Date().toISOString(),
      status: 'ONLINE'
    };
    localStorage.setItem(KEYS.ACTIVE_NODE, JSON.stringify(node));
    return node;
  },

  getJobs: async (portFilter?: string): Promise<VerifiedJob[]> => {
    await new Promise(resolve => setTimeout(resolve, 600)); 
    const stored = localStorage.getItem(KEYS.JOBS);
    let allJobs: VerifiedJob[] = stored ? JSON.parse(stored) : MOCK_JOBS;
    
    if (portFilter && portFilter.trim()) {
      const filter = portFilter.toLowerCase().trim();
      allJobs = allJobs.filter(j => {
        const loc = j.portLocation.toLowerCase().trim();
        // Bidirectional fuzzy matching
        return loc.includes(filter) || filter.includes(loc);
      });
    }
    
    return allJobs;
  },

  saveJob: async (job: VerifiedJob) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const node = DatabaseService.getActiveNode();
    const stored = localStorage.getItem(KEYS.JOBS);
    const jobs = stored ? JSON.parse(stored) : MOCK_JOBS;
    const updated = [{ ...job, nodeId: node.id }, ...jobs];
    localStorage.setItem(KEYS.JOBS, JSON.stringify(updated));
    return updated;
  },

  getApplicants: async (portFilter?: string): Promise<Applicant[]> => {
    await new Promise(resolve => setTimeout(resolve, 800)); 
    const stored = localStorage.getItem(KEYS.APPLICANTS);
    const allApps: Applicant[] = stored ? JSON.parse(stored) : MOCK_APPLICANTS;
    
    if (portFilter && portFilter.trim()) {
      const filter = portFilter.toLowerCase().trim();
      return allApps.filter(a => {
        const loc = a.portLocation.toLowerCase().trim();
        // Bidirectional fuzzy matching ensures 'Vizhinjam Port' matches 'Vizhinjam'
        return loc.includes(filter) || filter.includes(loc);
      });
    }
    
    return allApps;
  },

  saveApplicant: async (applicant: Applicant) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    const node = DatabaseService.getActiveNode();
    const stored = localStorage.getItem(KEYS.APPLICANTS);
    const apps = stored ? JSON.parse(stored) : MOCK_APPLICANTS;
    const updated = [{ ...applicant, nodeId: node.id }, ...apps];
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    return updated;
  },

  updateApplicantStatus: async (id: string, status: any) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    const stored = localStorage.getItem(KEYS.APPLICANTS);
    const apps: Applicant[] = stored ? JSON.parse(stored) : MOCK_APPLICANTS;
    const updated = apps.map(a => a.id === id ? { ...a, status } : a);
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    return updated;
  }
};
