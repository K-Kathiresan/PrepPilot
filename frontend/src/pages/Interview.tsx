import { useState } from "react";
import { AlertCircle } from "lucide-react";

import { usePreparation } from "../context/usePreparation";

import InterviewSetup from "../components/InterviewSetup";
import InterviewSession from "../components/InterviewSession";
import InterviewFeedback from "../components/InterviewFeedback";
import InterviewSummary from "../components/InterviewSummary";

import {
  startInterview,
  submitInterviewAnswer,
  summarizeInterview,
} from "../services/interviewService";

import { getApiErrorMessage } from "../services/api";

import type {
  InterviewContext,
  InterviewQuestion,
  InterviewTurn,
  InterviewSummaryResponse,
} from "../types/interview";

import type { CompanyIntelligenceResponse } from "../types/company";

type InterviewStage = "SETUP" | "QUESTION" | "FEEDBACK" | "SUMMARY";

/**
 * Convert company intelligence into contextual information
 * that the AI interviewer can use.
 */
function buildCompanyContext(
  company: CompanyIntelligenceResponse | null,
): string | null {
  if (!company) {
    return null;
  }

  const rounds = company.recruitment_rounds
    .map(
      (round, index) =>
        `${index + 1}. ${round.round_name}
Status: ${round.status}
Evidence basis: ${round.evidence_basis}
Description: ${round.description}
Topics: ${round.topics.join(", ")}`,
    )
    .join("\n\n");

  return [
    `Company: ${company.company_name}`,
    `Target role: ${company.target_role}`,
    `Hiring type: ${company.hiring_type}`,
    `Graduation year: ${company.graduation_year}`,
    `Verification status: ${company.verification_status}`,
    `Overview: ${company.overview}`,
    `Recruitment rounds:\n${rounds}`,
    `Preparation topics: ${company.preparation_topics.join(", ")}`,
    `Research limitations: ${company.limitations.join("; ")}`,
  ].join("\n\n");
}

export default function Interview() {
  const { resume, jobDescription, companyResult } = usePreparation();

  // Interview lifecycle
  const [stage, setStage] = useState<InterviewStage>("SETUP");

  const [totalQuestions, setTotalQuestions] = useState(5);

  const [targetRole, setTargetRole] = useState("");

  // Preserve the original interview context
  const [sessionContext, setSessionContext] = useState<InterviewContext | null>(
    null,
  );

  // Question and answer state
  const [currentQuestion, setCurrentQuestion] =
    useState<InterviewQuestion | null>(null);

  const [nextQuestion, setNextQuestion] = useState<InterviewQuestion | null>(
    null,
  );

  const [answer, setAnswer] = useState("");

  // Interview history
  const [history, setHistory] = useState<InterviewTurn[]>([]);

  const [interviewCompleted, setInterviewCompleted] = useState(false);

  // Final performance report
  const [summary, setSummary] = useState<InterviewSummaryResponse | null>(null);

  // Request state
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // Preparation readiness
  const resumeReady = Boolean(resume?.extracted_text.trim());

  const jobDescriptionReady = jobDescription.trim().length > 0;

  const latestTurn = history.length > 0 ? history[history.length - 1] : null;

  /**
   * Start a new interview.
   */
  async function handleStartInterview() {
    if (loading) {
      return;
    }

    if (!resume || !resumeReady || !jobDescriptionReady) {
      setError(
        "Please upload your resume and enter a job description before starting.",
      );

      return;
    }

    setError("");
    setLoading(true);

    const context: InterviewContext = {
      resume_text: resume.extracted_text.trim(),
      job_description: jobDescription.trim(),
      company_context: buildCompanyContext(companyResult),
    };

    try {
      const response = await startInterview({
        ...context,
        total_questions: totalQuestions,
      });

      setSessionContext(context);
      setTargetRole(response.target_role);
      setTotalQuestions(response.total_questions);

      setCurrentQuestion(response.first_question);
      setNextQuestion(null);

      setAnswer("");
      setHistory([]);
      setSummary(null);

      setInterviewCompleted(false);

      setStage("QUESTION");
    } catch (error) {
      setError(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  /**
   * Submit the current answer and receive an evaluation.
   */
  async function handleSubmitAnswer() {
    if (loading || !currentQuestion || !sessionContext || !answer.trim()) {
      return;
    }

    setError("");
    setLoading(true);

    const submittedAnswer = answer.trim();

    try {
      const response = await submitInterviewAnswer({
        ...sessionContext,
        total_questions: totalQuestions,
        history,
        current_question: currentQuestion,
        answer: submittedAnswer,
      });

      const completedTurn: InterviewTurn = {
        question: currentQuestion,
        answer: submittedAnswer,
        evaluation: response.evaluation,
      };

      const updatedHistory = [...history, completedTurn];

      const completed =
        response.interview_completed || updatedHistory.length >= totalQuestions;

      if (!completed && !response.next_question) {
        throw new Error(
          "The interviewer did not return the next question. Please try submitting your answer again.",
        );
      }

      setHistory(updatedHistory);
      setNextQuestion(response.next_question);

      setInterviewCompleted(completed);

      setAnswer("");
      setStage("FEEDBACK");
    } catch (error) {
      setError(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  /**
   * Generate the final interview summary.
   */
  async function handleGenerateSummary() {
    if (loading || !sessionContext || history.length === 0) {
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await summarizeInterview({
        ...sessionContext,
        history,
      });

      setSummary(response);
      setStage("SUMMARY");
    } catch (error) {
      setError(getApiErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  /**
   * Continue to the next question or final summary.
   */
  async function handleContinue() {
    if (loading) {
      return;
    }

    setError("");

    if (interviewCompleted) {
      await handleGenerateSummary();
      return;
    }

    if (!nextQuestion) {
      setError("Unable to continue because the next question is unavailable.");

      return;
    }

    setCurrentQuestion(nextQuestion);
    setNextQuestion(null);

    setAnswer("");
    setStage("QUESTION");
  }

  /**
   * Reset only the interview session.
   * Resume, JD and company research remain available.
   */
  function handleRestart() {
    setStage("SETUP");

    setTargetRole("");
    setSessionContext(null);

    setCurrentQuestion(null);
    setNextQuestion(null);

    setAnswer("");
    setHistory([]);

    setInterviewCompleted(false);
    setSummary(null);

    setError("");
    setLoading(false);
  }

  return (
    <section className="mx-auto max-w-7xl space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-semibold text-white">AI Mock Interview</h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Practice personalized interview questions based on your resume, target
          role and previous answers.
        </p>
      </div>

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl
            border border-red-500/30 bg-red-500/10
            p-4 text-sm text-red-300"
        >
          <AlertCircle size={20} className="shrink-0" />

          <p>{error}</p>
        </div>
      )}

      {/* Interview setup */}
      {stage === "SETUP" && (
        <InterviewSetup
          resumeReady={resumeReady}
          resumeName={resume?.filename}
          jobDescriptionReady={jobDescriptionReady}
          companyName={companyResult?.company_name}
          totalQuestions={totalQuestions}
          loading={loading}
          onQuestionCountChange={setTotalQuestions}
          onStart={handleStartInterview}
        />
      )}

      {/* Active interview question */}
      {stage === "QUESTION" && currentQuestion && (
        <InterviewSession
          targetRole={targetRole}
          question={currentQuestion}
          questionNumber={history.length + 1}
          totalQuestions={totalQuestions}
          answer={answer}
          loading={loading}
          onAnswerChange={setAnswer}
          onSubmit={handleSubmitAnswer}
        />
      )}

      {/* Answer evaluation */}
      {stage === "FEEDBACK" && latestTurn && (
        <InterviewFeedback
          turn={latestTurn}
          questionsCompleted={history.length}
          totalQuestions={totalQuestions}
          interviewCompleted={interviewCompleted}
          loading={loading}
          onContinue={handleContinue}
        />
      )}

      {/* Final performance summary */}
      {stage === "SUMMARY" && summary && (
        <InterviewSummary
          summary={summary}
          history={history}
          targetRole={targetRole}
          onRestart={handleRestart}
        />
      )}
    </section>
  );
}
