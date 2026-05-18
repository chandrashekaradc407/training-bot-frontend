'use client';

import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

interface Props {
	question: QuizQuestion;
}

export default function MultiSelectQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	const selected = (answers[question.id] as string[]) || [];

	const toggleOption = (value: string) => {
		if (selected.includes(value)) {
			setAnswer(
				question.id,
				selected.filter(v => v !== value),
			);
		} else {
			setAnswer(question.id, [...selected, value]);
		}
	};

	return (
		<div className='space-y-3'>
			{question.options.map(option => (
				<label key={option.id} className='flex items-center gap-3 border rounded-xl p-4 cursor-pointer'>
					<input type='checkbox' checked={selected.includes(option.optionLabel)} onChange={() => toggleOption(option.optionLabel)} />

					<span>{option.optionLabel}</span>
				</label>
			))}
		</div>
	);
}
