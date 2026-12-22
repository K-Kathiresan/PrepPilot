import api from "./api";

import type {
  CompanyResearchRequest,
  CompanyIntelligenceResponse,
} from "../types/company";

export async function researchCompany(
  request: CompanyResearchRequest
): Promise<CompanyIntelligenceResponse> {
  const response = await api.post<CompanyIntelligenceResponse>(
    "/api/company/research",
    request,
    {
      timeout: 180000,
    }
  );

  return response.data;
}