import { useAuthStore } from '@/store/auth.store';

export const streamChat = (
  message: string,
  onMessage: (chunk: string) => void,
  onDone: () => void
) => {
  const token = useAuthStore.getState().token;
  const controller = new AbortController();

  fetch(
    `http://localhost:8888/api/chat/stream?message=${encodeURIComponent(message)}`,
    {
      method: 'GET',
      headers: {
        Accept: 'text/event-stream',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: controller.signal,
    }
  )
    .then(async (response) => {
      if (!response.ok) {
        onDone();
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        onDone();
        return;
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split(/\r?\n\r?\n/);
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
          const dataLine = chunk
            .split(/\r?\n/)
            .find((line) => line.startsWith('data:'));

          if (!dataLine) continue;

          const data = dataLine.replace(/^data:\s*/, '');
          if (data === '[DONE]') {
            controller.abort();
            onDone();
            return;
          }

          onMessage(data);
        }
      }

      if (buffer.includes('data:')) {
        const dataLine = buffer
          .split(/\r?\n/)
          .find((line) => line.startsWith('data:'));

        if (dataLine) {
          const data = dataLine.replace(/^data:\s*/, '');
          if (data !== '[DONE]') {
            onMessage(data);
          }
        }
      }

      onDone();
    })
    .catch(() => {
      onDone();
    });

  return () => controller.abort();
};