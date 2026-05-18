'use client';

export default function LeaderboardTable({ data }: any) {
	return (
		<div className='overflow-auto border rounded-lg'>
			<table className='w-full'>
				<thead className='bg-gray-100 dark:bg-gray-900'>
					<tr>
						<th className='p-3 text-left'>Rank</th>
						<th className='p-3 text-left'>User</th>
						<th className='p-3 text-left'>Score</th>
					</tr>
				</thead>

				<tbody>
					{data.map((item: any) => (
						<tr key={item.userId} className='border-t hover:bg-gray-50 dark:hover:bg-gray-800'>
							<td className='p-3'>#{item.rank}</td>
							<td className='p-3'>{item.userName}</td>
							<td className='p-3'>{item.score}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}
