'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import QuestionRenderer from '@/components/quiz/question-renderer';
import QuizSubmitButton from '@/components/quiz/quiz-submit-button';
import { useQuizStore } from '@/store/quiz.store';
import { startQuiz } from '@/services/quiz.service';

export default function QuizPage() {
	const params = useParams();

	const { currentAttempt, setAttempt } = useQuizStore();

	const mutation = useMutation({
		mutationFn: () => startQuiz(Number(params.id)),
		onSuccess: data => {
			setAttempt(data);
		},
	});

	useEffect(() => {
		mutation.mutate();
	}, []);

	if (!currentAttempt) {
		return <div>Loading quiz...</div>;
	}

	return (
		<div className='space-y-8'>
			<div>
				<h1 className='text-3xl font-bold'>{currentAttempt.quiz.title}</h1>

				<p className='text-muted-foreground'>{currentAttempt.quiz.description}</p>
			</div>

			<div className='space-y-8'>
				{currentAttempt.quiz.questions.map((question, index) => (
					<div key={question.id} className='rounded-2xl border border-border p-6 bg-card'>
						<div className='mb-4'>
							<h2 className='font-semibold text-lg'>
								{index + 1}. {question.question}
							</h2>
						</div>

						{/* <QuestionRenderer question={question} /> */}
					</div>
				))}
			</div>

			<QuizSubmitButton />
		</div>
	);
}
