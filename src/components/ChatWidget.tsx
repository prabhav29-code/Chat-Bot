'use client';
import { useState } from 'react';

// This defines the structure of our chat messages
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
    if (!input.trim()) return;

    // 1. Add user's message to the chat window immediately
    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput(''); // Clear the input field
    setIsLoading(true);

    try {
      // 2. Send the message to our custom backend API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      
      // 3. Add the AI's reply to the chat window
      if (data.reply) {
        setMessages([...newMessages, { role: 'ai', content: data.reply }]);
      } else {
        setMessages([...newMessages, { role: 'ai', content: 'Received an empty response.' }]);
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages([...newMessages, { role: 'ai', content: 'Sorry, I encountered an error.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="w-80 h-96 bg-white border border-gray-200 rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="bg-blue-600 text-white p-3 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">AI Assistant</h3>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          
          {/* Chat Window */}
          <div className="flex-1 p-4 bg-gray-50 flex flex-col gap-3 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-gray-400 text-sm text-center mt-auto mb-auto">Ask me anything!</p>
            ) : (
              messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`max-w-[85%] p-2 rounded-lg text-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white self-end' 
                      : 'bg-gray-200 text-gray-800 self-start'
                  }`}
                >
                  {msg.content}
                </div>
              ))
            )}
            {isLoading && (
              <div className="bg-gray-200 text-gray-800 self-start max-w-[80%] p-2 rounded-lg text-sm italic">
                Typing...
              </div>
            )}
          </div>
          
          {/* Input Area */}
          <div className="p-3 border-t bg-white rounded-b-lg flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:border-blue-600 text-black"
            />
            <button 
              onClick={sendMessage}
              disabled={isLoading}
              className="bg-blue-600 text-white px-3 rounded-md text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-400"
            >
              Send
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors font-semibold"
        >
          💬 Chat
        </button>
      )}
    </div>
  );
}