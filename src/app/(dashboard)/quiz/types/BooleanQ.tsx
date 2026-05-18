'use client';

export default function BooleanQ({ question, onSubmit }: any) {
	return (
		<div className='flex gap-4'>
			<button className='bg-green-600 text-white px-4 py-2' onClick={() => onSubmit('true')}>
				True
			</button>

			<button className='bg-red-600 text-white px-4 py-2' onClick={() => onSubmit('false')}>
				False
			</button>
		</div>
	);
}
