
import api from "./api";
import type {
  AnalysisRequest,
  AnalysisResponse,
} from "../types/analysis";

export async function analyzeResume(
  request: AnalysisRequest
): Promise<AnalysisResponse> {
  const response = await api.post<AnalysisResponse>(
    "/api/analysis",
    request,
    {
      timeout: 120000,
    }
  );

  return response.data;
}
