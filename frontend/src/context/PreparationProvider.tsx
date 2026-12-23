import { useState } from "react";
import type { ReactNode } from "react";

import { PreparationContext } from "./PreparationContext";

import type { ResumeExtractionResponse } from "../types/resume";
import type { AnalysisResponse } from "../types/analysis";
import type { CompanyIntelligenceResponse } from "../types/company";

interface PreparationProviderProps {
  children: ReactNode;
}

export default function PreparationProvider({
  children,
}: PreparationProviderProps) {
  const [resume, setResume] = useState<ResumeExtractionResponse | null>(null);

  const [jobDescription, setJobDescription] = useState("");

  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(
    null,
  );

  const [companyResult, setCompanyResult] =
    useState<CompanyIntelligenceResponse | null>(null);

  function resetPreparation() {
    setResume(null);
    setJobDescription("");
    setAnalysisResult(null);
    setCompanyResult(null);
  }

  return (
    <PreparationContext.Provider
      value={{
        resume,
        setResume,
        jobDescription,
        setJobDescription,
        analysisResult,
        setAnalysisResult,
        companyResult,
        setCompanyResult,
        resetPreparation,
      }}
    >
      {children}
    </PreparationContext.Provider>
  );
}
