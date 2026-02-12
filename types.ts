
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
  rating: number; // 0-100 based on AI match
  securityStatus: 'CLEAR' | 'FLAGGED' | 'PENDING';
  status: ApplicantStatus;
  appliedFor: string;
  submissionDate: string;
  phone: string;
}

export interface VerifiedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  description: string;
  verified: boolean;
  qrCode: string;
  postedBy?: string;
}

export enum UserRole {
  JOB_SEEKER = 'JOB_SEEKER',
  PORT_OFFICER = 'PORT_OFFICER'
}
