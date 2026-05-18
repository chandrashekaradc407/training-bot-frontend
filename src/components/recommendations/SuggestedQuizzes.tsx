export default function SuggestedQuizzes() {
	const quizzes = ['Advanced Spring Boot', 'Java Concurrency', 'Database Indexing'];

	return (
		<div className='border rounded-lg p-4'>
			<h2 className='font-semibold mb-3'>Suggested Quizzes</h2>

			<div className='space-y-2'>
				{quizzes.map(q => (
					<div key={q} className='border rounded p-3 hover:bg-gray-50'>
						{q}
					</div>
				))}
			</div>
		</div>
	);
}
