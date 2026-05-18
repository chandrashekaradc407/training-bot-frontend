'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { submitAnswer } from '@/services/quiz.service';
import { useQuizStore } from '@/store/quiz.store';
import { fetchQuizResult } from '@/services/quiz-service';

export default function QuizSubmitButton() {
	const router = useRouter();

	const { currentAttempt, answers, resetQuiz } = useQuizStore();

	const mutation = useMutation({
		mutationFn: async () => {
			if (!currentAttempt) return;

			for (const [questionId, answer] of Object.entries(answers)) {
				await submitAnswer({
					attemptId: currentAttempt.id,
					questionId: Number(questionId),
					answer: Array.isArray(answer) ? answer.join(',') : answer,
				});
			}

			return fetchQuizResult(currentAttempt.id);
		},

		onSuccess: result => {
			resetQuiz();

			router.push(`/dashboard/quiz/result/${result?.attemptId}`);
		},
	});

	return (
		<button onClick={() => mutation.mutate()} className='px-8 py-4 rounded-xl bg-primary text-white'>
			Submit Quiz
		</button>
	);
}
