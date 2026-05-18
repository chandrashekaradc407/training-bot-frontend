'use client';

import { useQuizStore } from '@/store/quiz.store';
import { QuizQuestion } from '@/types/quiz';

interface Props {
	question: QuizQuestion;
}

export default function BooleanQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='flex gap-4'>
			{['true', 'false'].map(value => (
				<button key={value} onClick={() => setAnswer(question.id, value)} className={`px-6 py-3 rounded-xl border ${answers[question.id] === value ? 'bg-primary text-white' : ''}`}>
					{value}
				</button>
			))}
		</div>
	);
}
