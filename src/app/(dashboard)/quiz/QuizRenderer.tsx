'use client';

import { submitAnswer } from '@/services/quiz.service';
import { useState } from 'react';
import BooleanQ from './types/BooleanQ';
import TextQ from './types/TextQ';
import MultiSelect from './types/MultiSelect';
import SingleSelect from './types/SingleSelect';

export default function QuizRenderer({ quiz, attempt }: any) {
	const [index, setIndex] = useState(0);

	const question = quiz.questions[index];

	const handleSubmit = async (answer: any) => {
		await submitAnswer({
			attemptId: attempt.id,
			questionId: question.id,
			answer,
		});

		setIndex((prev: any) => prev + 1);
	};

	if (!question) {
		return <div className='p-6 bg-green-100 rounded'>🎉 Quiz Completed!</div>;
	}

	return (
		<div className='border p-4 rounded'>
			<div className='mb-2 text-sm text-gray-500'>
				Question {index + 1} / {quiz.questions.length}
			</div>

			<h2 className='text-lg font-semibold mb-4'>{question.question}</h2>

			{question.questionType === 'SINGLE_SELECT' && <SingleSelect question={question} onSubmit={handleSubmit} />}

			{question.questionType === 'MULTI_SELECT' && <MultiSelect question={question} onSubmit={handleSubmit} />}

			{question.questionType === 'BOOLEAN' && <BooleanQ question={question} onSubmit={handleSubmit} />}

			{question.questionType === 'TEXT' && <TextQ question={question} onSubmit={handleSubmit} />}
		</div>
	);
}
