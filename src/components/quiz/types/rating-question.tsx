'use client';

import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

interface Props {
	question: QuizQuestion;
}

export default function RatingQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='flex gap-3'>
			{[1, 2, 3, 4, 5].map(value => (
				<button key={value} onClick={() => setAnswer(question.id, String(value))} className={`h-12 w-12 rounded-full border ${answers[question.id] === String(value) ? 'bg-primary text-white' : ''}`}>
					{value}
				</button>
			))}
		</div>
	);
}
