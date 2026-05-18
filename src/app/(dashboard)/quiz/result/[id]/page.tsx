'use client';

import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchQuizResult } from '@/services/quiz-service';

export default function QuizResultPage() {
	const params = useParams();

	const { data } = useQuery({
		queryKey: ['quiz-result', params.id],
		queryFn: () => fetchQuizResult(Number(params.id)),
	});

	if (!data) {
		return <div>Loading...</div>;
	}

	return (
		<div className='max-w-3xl mx-auto'>
			<div className='rounded-3xl border border-border p-10 bg-card'>
				<h1 className='text-4xl font-bold mb-8'>Quiz Result</h1>

				<div className='space-y-4'>
					<div>Total Score: {data.totalScore}</div>

					<div>Obtained Score: {data.obtainedScore}</div>

					<div>Status: {data.passed ? 'PASSED ✅' : 'FAILED ❌'}</div>
				</div>
			</div>
		</div>
	);
}
