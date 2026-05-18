'use client';

import { ThumbsDown, ThumbsUp } from 'lucide-react';
import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

interface Props {
	question: QuizQuestion;
}

export default function LikeDislikeQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='flex gap-4'>
			<button onClick={() => setAnswer(question.id, 'LIKE')} className={`p-4 rounded-xl border ${answers[question.id] === 'LIKE' ? 'bg-primary text-white' : ''}`}>
				<ThumbsUp />
			</button>

			<button onClick={() => setAnswer(question.id, 'DISLIKE')} className={`p-4 rounded-xl border ${answers[question.id] === 'DISLIKE' ? 'bg-primary text-white' : ''}`}>
				<ThumbsDown />
			</button>
		</div>
	);
}
