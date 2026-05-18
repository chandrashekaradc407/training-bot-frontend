'use client';

import { QuizQuestion } from '@/types/quiz';
import { useQuizStore } from '@/store/quiz.store';

const emojis = ['😡', '😕', '😐', '😊', '😍'];

interface Props {
	question: QuizQuestion;
}

export default function EmojiQuestion({ question }: Props) {
	const { answers, setAnswer } = useQuizStore();

	return (
		<div className='flex gap-4 text-4xl'>
			{emojis.map(emoji => (
				<button key={emoji} onClick={() => setAnswer(question.id, emoji)} className={`transition hover:scale-125 ${answers[question.id] === emoji ? 'scale-125' : ''}`}>
					{emoji}
				</button>
			))}
		</div>
	);
}
