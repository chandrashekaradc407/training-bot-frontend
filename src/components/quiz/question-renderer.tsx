'use client';

import { QuizQuestion } from '@/types/quiz';
import SingleSelectQuestion from './types/single-select-question';
import MultiSelectQuestion from './types/multi-select-question';
import BooleanQuestion from './types/boolean-question';
import TextQuestion from './types/text-question';
import RatingQuestion from './types/rating-question';
import EmojiQuestion from './types/emoji-question';
import LikeDislikeQuestion from './types/like-dislike-question';
import SliderQuestion from './types/slider-question';

interface Props {
	question: QuizQuestion;
}

export default function QuestionRenderer({ question }: Props) {
	switch (question.questionType) {
		case 'SINGLE_SELECT':
			return <SingleSelectQuestion question={question} />;

		case 'MULTI_SELECT':
			return <MultiSelectQuestion question={question} />;

		case 'BOOLEAN':
			return <BooleanQuestion question={question} />;

		case 'TEXT':
			return <TextQuestion question={question} />;

		case 'RATING':
			return <RatingQuestion question={question} />;

		case 'EMOJI':
			return <EmojiQuestion question={question} />;

		case 'LIKE_DISLIKE':
			return <LikeDislikeQuestion question={question} />;

		case 'SLIDER':
			return <SliderQuestion question={question} />;

		default:
			return null;
	}
}
