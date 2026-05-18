export default function QuizResult({ result }: any) {
	return (
		<div className='p-6 border rounded bg-green-50'>
			<h2 className='text-xl font-bold'>Quiz Completed 🎉</h2>

			<p>Total Score: {result.totalScore}</p>
			<p>Obtained Score: {result.obtainedScore}</p>
			<p>Status: {result.passed ? 'PASSED ✅' : 'FAILED ❌'}</p>
		</div>
	);
}
