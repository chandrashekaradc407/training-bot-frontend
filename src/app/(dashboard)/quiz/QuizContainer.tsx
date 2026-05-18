'use client';

import { startQuiz } from '@/services/quiz.service';
import { useEffect, useState } from 'react';
import QuizRenderer from './QuizRenderer';
export default function QuizContainer() {
	const [quiz, setQuiz] = useState<any>(null);
	const [attempt, setAttempt] = useState<any>(null);

	useEffect(() => {
		loadQuiz();
	}, []);

	const loadQuiz = async () => {
		const res = await startQuiz(1);

		setQuiz(res.quiz);
		setAttempt(res);
	};

	if (!quiz) return <div className='p-4'>Loading Quiz...</div>;

	return (
		<div className='p-6'>
			<h1 className='text-2xl font-bold mb-4'>{quiz.title}</h1>

			<QuizRenderer quiz={quiz} attempt={attempt} />
		</div>
	);
}
