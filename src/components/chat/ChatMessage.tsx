'use client';

import ReactMarkdown from 'react-markdown';

export default function ChatMessage({ message }: any) {
	const isUser = message.role === 'user';

	return (
		<div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
			<div className={`max-w-xl p-3 rounded-lg ${isUser ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-800'}`}>
				<ReactMarkdown>{message.content}</ReactMarkdown>
			</div>
		</div>
	);
}
