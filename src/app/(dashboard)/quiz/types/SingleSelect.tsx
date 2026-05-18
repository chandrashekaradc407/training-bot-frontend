'use client';

import { useState } from 'react';

export default function SingleSelect({ question, onSubmit }: any) {
	const [selected, setSelected] = useState('');

	return (
		<div>
			{question.options.map((opt: any) => (
				<label key={opt.id} className='block p-2 border mb-2'>
					<input type='radio' name='opt' value={opt.optionLabel} onChange={() => setSelected(opt.optionLabel)} />
					<span className='ml-2'>{opt.optionLabel}</span>
				</label>
			))}

			<button className='mt-3 bg-blue-600 text-white px-4 py-2' onClick={() => onSubmit(selected)}>
				Submit
			</button>
		</div>
	);
}
