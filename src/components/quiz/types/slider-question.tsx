'use client';

import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

interface Props {
	question: QuizQuestion;
}

export default function SliderQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='space-y-3'>
			<input type='range' min={0} max={100} value={(answers[question.id] as string) || '50'} onChange={e => setAnswer(question.id, e.target.value)} className='w-full' />

			<div className='text-sm text-muted-foreground'>Value: {answers[question.id] || 50}</div>
		</div>
	);
}
