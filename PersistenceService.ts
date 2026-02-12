
import { Applicant, VerifiedJob, CloudNode } from './types';
import { MOCK_APPLICANTS, MOCK_JOBS } from './constants';

const KEYS = {
  JOBS: 'P360_CLOUD_JOBS',
  APPLICANTS: 'P360_CLOUD_APPLICANTS',
  ACTIVE_NODE: 'P360_ACTIVE_NODE'
};

// We use a public, free KV relay to simulate a global database for multi-device sync.
const REMOTE_KV_URL = 'https://keyvalue.xyz/key';

export const DatabaseService = {
  // Logic to handle global sync via a shared Node ID
  getRemoteKey: (nodeId: string, type: 'jobs' | 'apps') => {
    // Sanitizing the node ID to create a unique remote key
    const sanitized = nodeId.replace(/[^a-zA-Z0-9]/g, '_').toUpperCase();
    return `P360_V3_${type}_${sanitized}`;
  },

  generateNodeId: () => {
    return 'NODE-' + Math.random().toString(36).substr(2, 4).toUpperCase();
  },

  getActiveNode: (): CloudNode => {
    const stored = localStorage.getItem(KEYS.ACTIVE_NODE);
    if (stored) return JSON.parse(stored);
    
    const newNode: CloudNode = {
      id: 'VIZHINJAM_CENTRAL', // Default shared node for easy testing
      name: 'Central Port Registry',
      lastSync: new Date().toISOString(),
      status: 'ONLINE'
    };
    localStorage.setItem(KEYS.ACTIVE_NODE, JSON.stringify(newNode));
    return newNode;
  },

  setActiveNode: (nodeId: string) => {
    const node: CloudNode = {
      id: nodeId.toUpperCase(),
      name: `Registry Node ${nodeId.toUpperCase()}`,
      lastSync: new Date().toISOString(),
      status: 'ONLINE'
    };
    localStorage.setItem(KEYS.ACTIVE_NODE, JSON.stringify(node));
    return node;
  },

  // Remote Push
  pushToCloud: async (nodeId: string, type: 'jobs' | 'apps', data: any) => {
    try {
      const key = DatabaseService.getRemoteKey(nodeId, type);
      await fetch(`${REMOTE_KV_URL}/${key}`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.warn("Cloud push failed, falling back to local storage.", e);
    }
  },

  // Remote Pull
  pullFromCloud: async (nodeId: string, type: 'jobs' | 'apps'): Promise<any | null> => {
    try {
      const key = DatabaseService.getRemoteKey(nodeId, type);
      const response = await fetch(`${REMOTE_KV_URL}/${key}`);
      if (response.ok) {
        const text = await response.text();
        return text ? JSON.parse(text) : null;
      }
    } catch (e) {
      console.warn("Cloud pull failed.", e);
    }
    return null;
  },

  getJobs: async (portFilter?: string): Promise<VerifiedJob[]> => {
    const node = DatabaseService.getActiveNode();
    const remoteJobs = await DatabaseService.pullFromCloud(node.id, 'jobs');
    
    let allJobs: VerifiedJob[] = remoteJobs || JSON.parse(localStorage.getItem(KEYS.JOBS) || 'null') || MOCK_JOBS;
    
    // Always keep local storage updated
    localStorage.setItem(KEYS.JOBS, JSON.stringify(allJobs));

    if (portFilter && portFilter.trim()) {
      const filter = portFilter.toLowerCase().trim();
      allJobs = allJobs.filter(j => {
        const loc = j.portLocation.toLowerCase().trim();
        return loc.includes(filter) || filter.includes(loc);
      });
    }
    
    return allJobs;
  },

  saveJob: async (job: VerifiedJob) => {
    const node = DatabaseService.getActiveNode();
    const jobs = await DatabaseService.getJobs();
    const updated = [{ ...job, nodeId: node.id }, ...jobs];
    
    localStorage.setItem(KEYS.JOBS, JSON.stringify(updated));
    await DatabaseService.pushToCloud(node.id, 'jobs', updated);
    return updated;
  },

  getApplicants: async (portFilter?: string): Promise<Applicant[]> => {
    const node = DatabaseService.getActiveNode();
    const remoteApps = await DatabaseService.pullFromCloud(node.id, 'apps');
    
    let allApps: Applicant[] = remoteApps || JSON.parse(localStorage.getItem(KEYS.APPLICANTS) || 'null') || MOCK_APPLICANTS;
    
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(allApps));

    if (portFilter && portFilter.trim()) {
      const filter = portFilter.toLowerCase().trim();
      return allApps.filter(a => {
        const loc = a.portLocation.toLowerCase().trim();
        return loc.includes(filter) || filter.includes(loc);
      });
    }
    
    return allApps;
  },

  saveApplicant: async (applicant: Applicant) => {
    const node = DatabaseService.getActiveNode();
    const apps = await DatabaseService.getApplicants();
    const updated = [{ ...applicant, nodeId: node.id }, ...apps];
    
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    await DatabaseService.pushToCloud(node.id, 'apps', updated);
    return updated;
  },

  updateApplicantStatus: async (id: string, status: any) => {
    const node = DatabaseService.getActiveNode();
    const apps = await DatabaseService.getApplicants();
    const updated = apps.map(a => a.id === id ? { ...a, status } : a);
    
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    await DatabaseService.pushToCloud(node.id, 'apps', updated);
    return updated;
  }
};
