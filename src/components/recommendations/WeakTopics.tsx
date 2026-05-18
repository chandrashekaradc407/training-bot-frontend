export default function WeakTopics() {
	const topics = ['Spring Security', 'Java Streams', 'SQL Optimization'];

	return (
		<div className='border rounded-lg p-4'>
			<h2 className='font-semibold mb-3'>Weak Topics</h2>

			<div className='space-y-2'>
				{topics.map(t => (
					<div key={t} className='bg-red-100 text-red-700 px-3 py-2 rounded'>
						{t}
					</div>
				))}
			</div>
		</div>
	);
}
