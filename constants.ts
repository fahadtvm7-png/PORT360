
import { VerifiedJob, Applicant, ApplicantStatus } from './types';

export const SCORING_WEIGHTS = {
  FEE_REQUESTED: 40,
  UNVERIFIED_SOURCE: 30,
  GENERIC_MESSAGE: 20,
  MATCHES_REPORT: 30,
  URGENCY_LANGUAGE: 25,
  POOR_GRAMMAR: 15,
};

export const MOCK_JOBS: VerifiedJob[] = [
  {
    id: 'VIZ-772-B',
    title: 'Container Terminal Supervisor',
    company: 'Vizhinjam International Seaport',
    location: 'Gate 4, Vizhinjam Port',
    salary: '₹1,45,000 / mo',
    description: 'Oversee automated crane operations and vessel turnaround scheduling. Deep-water port experience mandatory.',
    verified: true,
    qrCode: 'P360-AUTH-VIZ-001'
  },
  {
    id: 'VIZ-889-C',
    title: 'Maritime Security Specialist',
    company: 'Port Security Command',
    location: 'Main Operations Hub, Vizhinjam',
    salary: '₹95,000 / mo',
    description: 'Monitor perimeter sensors and gate access logs. Coordination with Indian Coast Guard required.',
    verified: true,
    qrCode: 'P360-AUTH-VIZ-002'
  },
  {
    id: 'KOL-112-A',
    title: 'Hydrographic Data Analyst',
    company: 'Kolkata Port Authority',
    location: 'Harbour Master Office',
    salary: '₹1,20,000 / mo',
    description: 'Analyze river siltation patterns and depth soundings for safe navigation.',
    verified: true,
    qrCode: 'P360-AUTH-KOL-001'
  }
];

export const MOCK_APPLICANTS: Applicant[] = [
  {
    id: 'APP-001',
    name: 'Rahul Vishwakarma',
    qualification: 'M.Tech Maritime Engineering',
    experience: '8 Years at Dubai DP World',
    rating: 94,
    securityStatus: 'CLEAR',
    // Added status as required by Applicant interface
    status: ApplicantStatus.PENDING,
    appliedFor: 'Container Terminal Supervisor',
    submissionDate: '2024-05-20T10:00:00Z',
    // Added phone as required by Applicant interface
    phone: '+91 9876543210'
  },
  {
    id: 'APP-002',
    name: 'Suresh Kumar',
    qualification: 'Ex-Navy Specialist',
    experience: '15 Years Service',
    rating: 88,
    securityStatus: 'CLEAR',
    // Added status as required by Applicant interface
    status: ApplicantStatus.PENDING,
    appliedFor: 'Maritime Security Specialist',
    submissionDate: '2024-05-21T09:30:00Z',
    // Added phone as required by Applicant interface
    phone: '+91 9123456789'
  },
  {
    id: 'APP-003',
    name: 'Anjali Menon',
    qualification: 'Logistics Graduate',
    experience: 'Fresher',
    rating: 45,
    securityStatus: 'FLAGGED',
    // Added status as required by Applicant interface
    status: ApplicantStatus.PENDING,
    appliedFor: 'Container Terminal Supervisor',
    submissionDate: '2024-05-22T14:15:00Z',
    // Added phone as required by Applicant interface
    phone: '+91 9988776655'
  }
];
