'use client';

import { useState } from 'react';

export default function MultiSelect({ question, onSubmit }: any) {
	const [selected, setSelected] = useState<string[]>([]);

	const toggle = (value: string) => {
		setSelected(prev => (prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]));
	};

	return (
		<div>
			{question.options.map((opt: any) => (
				<label key={opt.id} className='block p-2 border mb-2'>
					<input type='checkbox' onChange={() => toggle(opt.optionLabel)} />
					<span className='ml-2'>{opt.optionLabel}</span>
				</label>
			))}

			<button className='mt-3 bg-blue-600 text-white px-4 py-2' onClick={() => onSubmit(selected.join(','))}>
				Submit
			</button>
		</div>
	);
}
