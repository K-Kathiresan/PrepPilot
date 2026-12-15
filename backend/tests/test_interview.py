
import unittest
from unittest.mock import patch

from pydantic import ValidationError

from app.schemas.interview import (
    InterviewQuestion,
    AnswerEvaluation,
    InterviewTurn,
    InterviewStartRequest,
    InterviewAnswerRequest,
    InterviewSummaryRequest,
)

from app.services.interview_service import (
    GeneratedOpening,
    GeneratedEvaluation,
    GeneratedSummary,
    start_interview,
    evaluate_answer,
    summarize_interview,
)


class TestInterviewService(unittest.TestCase):

    def setUp(self):

        self.context = {
            "resume_text": (
                "Computer Science student with Java, "
                "Spring Boot, MySQL and REST API experience."
            ),
            "job_description": (
                "Hiring a Java Backend Developer with "
                "Spring Boot and database knowledge."
            )
        }

        self.question = InterviewQuestion(
            question="How does dependency injection work?",
            category="TECHNICAL",
            difficulty="MEDIUM"
        )

        self.next_question = InterviewQuestion(
            question="How does Spring Boot manage beans?",
            category="TECHNICAL",
            difficulty="MEDIUM"
        )

        self.evaluation = AnswerEvaluation(
            score=80,
            feedback="Good understanding of the concept.",
            strengths=["Correct explanation"],
            improvements=["Include a practical example"],
            suggested_answer=(
                "Dependency injection allows objects to "
                "receive their dependencies externally."
            )
        )

        self.turn = InterviewTurn(
            question=self.question,
            answer="Spring injects required dependencies.",
            evaluation=self.evaluation
        )

    @patch("app.services.interview_service.generate_response")
    def test_start_interview(self, mock_generate):

        mock_generate.return_value = GeneratedOpening(
            target_role="Java Backend Developer",
            first_question=self.question
        )

        request = InterviewStartRequest(
            **self.context,
            total_questions=5
        )

        result = start_interview(request)

        self.assertEqual(result.total_questions, 5)
        self.assertEqual(
            result.target_role,
            "Java Backend Developer"
        )
        self.assertEqual(result.first_question, self.question)

        mock_generate.assert_called_once()

    @patch("app.services.interview_service.generate_response")
    def test_evaluate_answer(self, mock_generate):

        mock_generate.return_value = GeneratedEvaluation(
            evaluation=self.evaluation,
            next_question=self.next_question
        )

        request = InterviewAnswerRequest(
            **self.context,
            total_questions=5,
            history=[],
            current_question=self.question,
            answer="Spring injects dependencies automatically."
        )

        result = evaluate_answer(request)

        self.assertEqual(result.evaluation.score, 80)
        self.assertEqual(result.questions_completed, 1)
        self.assertFalse(result.interview_completed)
        self.assertEqual(
            result.next_question,
            self.next_question
        )

        mock_generate.assert_called_once()

    @patch("app.services.interview_service.generate_response")
    def test_final_answer(self, mock_generate):

        mock_generate.return_value = GeneratedEvaluation(
            evaluation=self.evaluation,
            next_question=self.next_question
        )

        request = InterviewAnswerRequest(
            **self.context,
            total_questions=5,
            history=[self.turn] * 4,
            current_question=self.question,
            answer="My final interview answer."
        )

        result = evaluate_answer(request)

        self.assertEqual(result.questions_completed, 5)
        self.assertTrue(result.interview_completed)
        self.assertIsNone(result.next_question)

        mock_generate.assert_called_once()

    @patch("app.services.interview_service.generate_response")
    def test_question_limit_exceeded(self, mock_generate):

        request = InterviewAnswerRequest(
            **self.context,
            total_questions=5,
            history=[self.turn] * 5,
            current_question=self.question,
            answer="An additional answer."
        )

        with self.assertRaises(ValueError):
            evaluate_answer(request)

        mock_generate.assert_not_called()

    @patch("app.services.interview_service.generate_response")
    def test_missing_next_question(self, mock_generate):

        mock_generate.return_value = GeneratedEvaluation(
            evaluation=self.evaluation,
            next_question=None
        )

        request = InterviewAnswerRequest(
            **self.context,
            total_questions=5,
            history=[],
            current_question=self.question,
            answer="My interview answer."
        )

        with self.assertRaises(ValueError):
            evaluate_answer(request)

    @patch("app.services.interview_service.generate_response")
    def test_interview_summary(self, mock_generate):

        mock_generate.return_value = GeneratedSummary(
            performance_summary="Good overall performance.",
            strengths=["Java fundamentals"],
            weaknesses=["Practical examples"],
            recommended_topics=["Spring Boot architecture"],
            final_feedback="Continue practicing."
        )

        second_evaluation = self.evaluation.model_copy(
            update={"score": 60}
        )

        second_turn = self.turn.model_copy(
            update={"evaluation": second_evaluation}
        )

        request = InterviewSummaryRequest(
            **self.context,
            history=[self.turn, second_turn]
        )

        result = summarize_interview(request)

        self.assertEqual(result.overall_score, 70)
        self.assertIn(
            "Spring Boot architecture",
            result.recommended_topics
        )

        mock_generate.assert_called_once()

    def test_empty_history_validation(self):

        with self.assertRaises(ValidationError):
            InterviewSummaryRequest(
                **self.context,
                history=[]
            )


if __name__ == "__main__":
    unittest.main()
