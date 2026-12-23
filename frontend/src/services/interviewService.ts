import api from "./api";

import type {
  InterviewStartRequest,
  InterviewStartResponse,
  InterviewAnswerRequest,
  InterviewAnswerResponse,
  InterviewSummaryRequest,
  InterviewSummaryResponse,
} from "../types/interview";

export async function startInterview(
  request: InterviewStartRequest,
): Promise<InterviewStartResponse> {
  const response = await api.post<InterviewStartResponse>(
    "/api/interview/start",
    request,
    {
      timeout: 180000,
    },
  );

  return response.data;
}

export async function submitInterviewAnswer(
  request: InterviewAnswerRequest,
): Promise<InterviewAnswerResponse> {
  const response = await api.post<InterviewAnswerResponse>(
    "/api/interview/answer",
    request,
    {
      timeout: 180000,
    },
  );

  return response.data;
}

export async function summarizeInterview(
  request: InterviewSummaryRequest,
): Promise<InterviewSummaryResponse> {
  const response = await api.post<InterviewSummaryResponse>(
    "/api/interview/summary",
    request,
    {
      timeout: 180000,
    },
  );

  return response.data;
}
