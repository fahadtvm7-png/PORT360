
import { Applicant, VerifiedJob } from './types';
import { MOCK_APPLICANTS, MOCK_JOBS } from './constants';

const KEYS = {
  JOBS: 'P360_JOBS_REGISTRY',
  APPLICANTS: 'P360_APPLICANTS_POOL'
};

export const PersistenceService = {
  getJobs: (): VerifiedJob[] => {
    const stored = localStorage.getItem(KEYS.JOBS);
    return stored ? JSON.parse(stored) : MOCK_JOBS;
  },

  saveJob: (job: VerifiedJob) => {
    const jobs = PersistenceService.getJobs();
    const updated = [job, ...jobs];
    localStorage.setItem(KEYS.JOBS, JSON.stringify(updated));
    return updated;
  },

  getApplicants: (): Applicant[] => {
    const stored = localStorage.getItem(KEYS.APPLICANTS);
    return stored ? JSON.parse(stored) : MOCK_APPLICANTS;
  },

  saveApplicant: (applicant: Applicant) => {
    const apps = PersistenceService.getApplicants();
    const updated = [applicant, ...apps];
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    return updated;
  },

  updateApplicantStatus: (id: string, status: any) => {
    const apps = PersistenceService.getApplicants();
    const updated = apps.map(a => a.id === id ? { ...a, status } : a);
    localStorage.setItem(KEYS.APPLICANTS, JSON.stringify(updated));
    return updated;
  }
};
