export type HiringType = "ON_CAMPUS" | "OFF_CAMPUS";

export type RoundStatus = "CONFIRMED" | "POTENTIAL";

export type EvidenceBasis =
  | "CURRENT_OFFICIAL"
  | "HISTORICAL_OFFICIAL"
  | "THIRD_PARTY"
  | "ROLE_BASED_INFERENCE";

export type SourceType = "OFFICIAL" | "THIRD_PARTY";

export type VerificationStatus =
  | "VERIFIED"
  | "PARTIALLY_VERIFIED"
  | "UNVERIFIED";

export interface CompanyResearchRequest {
  company_name: string;
  target_role: string;
  hiring_type: HiringType;
  graduation_year: number;
}

export interface RecruitmentRound {
  round_name: string;
  description: string;
  topics: string[];
  status: RoundStatus;
  evidence_basis: EvidenceBasis;
  source_urls: string[];
}

export interface ResearchSource {
  title: string;
  url: string;
  source_type: SourceType;
  applicable_batch: string | null;
}

export interface CompanyIntelligenceResponse {
  company_name: string;
  target_role: string;
  hiring_type: string;
  graduation_year: number;
  overview: string;
  recruitment_rounds: RecruitmentRound[];
  preparation_topics: string[];
  eligibility_criteria: string[];
  verification_status: VerificationStatus;
  limitations: string[];
  sources: ResearchSource[];
}
