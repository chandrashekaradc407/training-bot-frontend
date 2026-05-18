'use client';

import { useQuizStore } from '@/store/quiz.store';
import { QuizQuestion } from '@/types/quiz';

interface Props {
	question: QuizQuestion;
}

export default function SingleSelectQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='space-y-3'>
			{question.options.map(option => (
				<label key={option.id} className='flex items-center gap-3 border border-border rounded-xl p-4 cursor-pointer hover:bg-muted/40'>
					<input type='radio' name={`question-${question.id}`} checked={answers[question.id] === option.optionLabel} onChange={() => setAnswer(question.id, option.optionLabel)} />

					<span>{option.optionLabel}</span>
				</label>
			))}
		</div>
	);
}
