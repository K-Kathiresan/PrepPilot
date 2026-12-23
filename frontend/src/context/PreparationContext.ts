import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

import type { ResumeExtractionResponse } from "../types/resume";
import type { AnalysisResponse } from "../types/analysis";
import type { CompanyIntelligenceResponse } from "../types/company";

export interface PreparationContextValue {
  resume: ResumeExtractionResponse | null;
  setResume: Dispatch<SetStateAction<ResumeExtractionResponse | null>>;

  jobDescription: string;
  setJobDescription: Dispatch<SetStateAction<string>>;

  analysisResult: AnalysisResponse | null;
  setAnalysisResult: Dispatch<SetStateAction<AnalysisResponse | null>>;

  companyResult: CompanyIntelligenceResponse | null;
  setCompanyResult: Dispatch<
    SetStateAction<CompanyIntelligenceResponse | null>
  >;

  resetPreparation: () => void;
}

export const PreparationContext = createContext<PreparationContextValue | null>(
  null,
);
