'use client';

import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

interface Props {
	question: QuizQuestion;
}

export default function TextQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<textarea rows={5} className='w-full rounded-xl border border-border bg-background p-4' value={(answers[question.id] as string) || ''} onChange={e => setAnswer(question.id, e.target.value)} />
	);
}
