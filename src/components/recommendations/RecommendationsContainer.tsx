'use client';

import { useEffect, useState } from 'react';
import { getRecommendations } from '@/services/recommendation.service';

export default function RecommendationsContainer() {
	const [recommendations, setRecommendations] = useState('');

	useEffect(() => {
		loadRecommendations();
	}, []);

	const loadRecommendations = async () => {
		const data = await getRecommendations(1);
		setRecommendations(data.response);
	};

	return (
		<div className='p-6'>
			<h1 className='text-2xl font-bold mb-4'>📚 AI Recommendations</h1>

			<div className='border rounded-lg p-6 whitespace-pre-wrap'>{recommendations}</div>
		</div>
	);
}
