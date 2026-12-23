export type QuestionCategory = "TECHNICAL" | "PROJECT" | "BEHAVIORAL" | "HR";

export type QuestionDifficulty = "EASY" | "MEDIUM" | "HARD";

export interface InterviewContext {
  resume_text: string;
  job_description: string;
  company_context?: string | null;
}

export interface InterviewQuestion {
  question: string;
  category: QuestionCategory;
  difficulty: QuestionDifficulty;
}

export interface AnswerEvaluation {
  score: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
  suggested_answer: string;
}

export interface InterviewTurn {
  question: InterviewQuestion;
  answer: string;
  evaluation: AnswerEvaluation;
}

export interface InterviewStartRequest extends InterviewContext {
  total_questions: number;
}

export interface InterviewStartResponse {
  target_role: string;
  total_questions: number;
  first_question: InterviewQuestion;
}

export interface InterviewAnswerRequest extends InterviewContext {
  total_questions: number;
  history: InterviewTurn[];
  current_question: InterviewQuestion;
  answer: string;
}

export interface InterviewAnswerResponse {
  evaluation: AnswerEvaluation;
  next_question: InterviewQuestion | null;
  questions_completed: number;
  interview_completed: boolean;
}

export interface InterviewSummaryRequest extends InterviewContext {
  history: InterviewTurn[];
}

export interface InterviewSummaryResponse {
  overall_score: number;
  performance_summary: string;
  strengths: string[];
  weaknesses: string[];
  recommended_topics: string[];
  final_feedback: string;
}
