'use client';

import { useState } from 'react';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    const message = input.trim();
    if (!message || isLoading) return;

    const userMessage: Message = { role: 'user', content: message };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data: { reply?: string; error?: string } = await response
        .json()
        .catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || 'The assistant could not answer. Please try again.');
      }

      if (!data.reply?.trim()) {
        throw new Error('The assistant returned an empty response. Please try again.');
      }

      setMessages([
        ...updatedMessages,
        { role: 'ai', content: data.reply },
      ]);
    } catch (error) {
      console.error('Chat request failed:', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Sorry, I encountered an unexpected error. Please try again.';

      setMessages([
        ...updatedMessages,
        { role: 'ai', content: errorMessage },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <section
          aria-label="AI chat assistant"
          className="flex h-[min(32rem,calc(100vh-2rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl"
        >
          <header className="flex items-center justify-between bg-blue-600 p-4 text-white">
            <div>
              <h2 className="font-semibold">AI Assistant</h2>
              <p className="text-xs text-blue-100">Ask us anything</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded p-1 text-xl leading-none hover:bg-blue-700"
            >
              ×
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex flex-1 flex-col gap-3 overflow-y-auto bg-gray-50 p-4"
          >
            {messages.length === 0 ? (
              <p className="my-auto text-center text-sm text-gray-500">
                Hi! How can I help you today?
              </p>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-lg p-3 text-sm ${
                    msg.role === 'user'
                      ? 'self-end bg-blue-600 text-white'
                      : 'self-start bg-white text-gray-800 shadow-sm ring-1 ring-gray-200'
                  }`}
                >
                  {msg.content}
                </div>
              ))
            )}

            {isLoading && (
              <div className="max-w-[80%] self-start rounded-lg bg-white p-3 text-sm italic text-gray-500 shadow-sm ring-1 ring-gray-200">
                Thinking…
              </div>
            )}
          </div>

          <form
            className="flex gap-2 border-t border-gray-200 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your message..."
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-md border border-gray-300 p-2 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="rounded-md bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              Send
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open chat assistant"
          className="rounded-full bg-blue-600 px-5 py-4 font-semibold text-white shadow-lg transition-colors hover:bg-blue-700"
        >
          💬 Chat
        </button>
      )}
    </div>
  );
}
