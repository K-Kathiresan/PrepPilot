
import api from "./api";
import type { ResumeExtractionResponse } from "../types/resume";

export async function uploadResume(
  file: File
): Promise<ResumeExtractionResponse> {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post<ResumeExtractionResponse>(
    "/api/resume/upload",
    formData,
    {
      timeout: 120000,
    }
  );

  return response.data;
}
