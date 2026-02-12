
export enum RiskLevel {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  SCAM = 'SCAM'
}

export enum ApplicantStatus {
  PENDING = 'PENDING',
  SHORTLISTED = 'SHORTLISTED',
  AUTHORIZED = 'AUTHORIZED',
  REJECTED = 'REJECTED',
  BLACKLISTED = 'BLACKLISTED'
}

export interface RiskFactor {
  rule: string;
  points: number;
  description: string;
}

export interface VerificationResult {
  score: number;
  level: RiskLevel;
  factors: RiskFactor[];
  summary: string;
}

export interface Applicant {
  id: string;
  name: string;
  qualification: string;
  experience: string;
  rating: number; 
  securityStatus: 'CLEAR' | 'FLAGGED' | 'PENDING';
  status: ApplicantStatus;
  appliedFor: string;
  submissionDate: string;
  phone: string;
  nodeId?: string;
  portLocation: string; // Used for filtering (e.g., 'Vizhinjam', 'Mumbai')
}

export interface VerifiedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  portLocation: string; // Canonical name for filtering
  salary: string;
  description: string;
  verified: boolean;
  qrCode: string;
  postedBy?: string;
  nodeId?: string;
}

export enum UserRole {
  JOB_SEEKER = 'JOB_SEEKER',
  PORT_OFFICER = 'PORT_OFFICER'
}

export interface CloudNode {
  id: string;
  name: string;
  lastSync: string;
  status: 'ONLINE' | 'OFFLINE' | 'SYNCING';
}
