'use client';

import { useRef, useState } from 'react';
import { useChatStore } from '@/store/chat.store';
import { useAutoScroll } from '@/hooks/useAutoScroll';
import { streamChat } from '@/services/stream.service';
import ChatMessage from './ChatMessage';

export default function ChatWindow() {
	const { messages, addMessage, streamingMessage, setStreamingMessage } = useChatStore();
	const [input, setInput] = useState('');
	const chatRef = useRef(null);

	// Auto-scroll to bottom when messages change
	useAutoScroll(chatRef, messages);

	const sendMessage = async () => {
		if (!input.trim()) return;

		addMessage({ role: 'user', content: input });

		let assistantText = '';

		const stop = streamChat(
			input,
			chunk => {
				assistantText += chunk;

				setStreamingMessage({
					role: 'assistant',
					content: assistantText,
				});
			},
			() => {
				addMessage({
					role: 'assistant',
					content: assistantText,
				});

				setStreamingMessage(null);
			},
		);

		setInput('');
	};

	return (
		<div className='flex flex-col h-full'>
			{/* Messages */}
			<div ref={chatRef} className='flex-1 overflow-y-auto p-4 space-y-4'>
				{messages.map((m, i) => (
					<ChatMessage key={i} message={m} />
				))}

				{/* Streaming message - appears while bot is typing */}
				{streamingMessage && <ChatMessage message={streamingMessage} />}
			</div>

			{/* Input */}
			<div className='p-4 border-t flex gap-2'>
				<input className='flex-1 border p-2' value={input} onChange={e => setInput(e.target.value)} placeholder='Ask anything...' />

				<button onClick={sendMessage} className='bg-blue-600 text-white px-4'>
					Send
				</button>
			</div>
		</div>
	);
}
