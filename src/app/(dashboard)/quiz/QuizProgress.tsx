export default function QuizProgress({ current, total }: any) {
	const percent = (current / total) * 100;

	return (
		<div className='w-full bg-gray-200 h-2 rounded'>
			<div className='bg-blue-600 h-2' style={{ width: `${percent}%` }} />
		</div>
	);
}
