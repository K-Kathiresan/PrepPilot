
export interface AnalysisRequest {
  resume_text: string;
  job_description: string;
}

export interface PreparationPlan {
  lock_in: string[];
  revise: string[];
  glance: string[];
}

export interface AnalysisResponse {
  target_role: string;
  match_score: number;
  summary: string;
  matching_skills: string[];
  missing_skills: string[];
  missing_ats_keywords: string[];
  preparation_plan: PreparationPlan;
}
