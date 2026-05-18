'use client';

import { useState } from 'react';

export default function TextQ({ question, onSubmit }: any) {
	const [text, setText] = useState('');

	return (
		<div>
			<textarea className='w-full border p-2' rows={4} onChange={e => setText(e.target.value)} />

			<button className='mt-3 bg-blue-600 text-white px-4 py-2' onClick={() => onSubmit(text)}>
				Submit
			</button>
		</div>
	);
}
