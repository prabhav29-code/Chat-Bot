import ChatWidget from "../components/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-24">

      <h1 className="text-9xl text-red-500">
        I AM WORKING!
      </h1>

      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        My SaaS Platform
      </h1>

      <p className="text-gray-600 text-lg">
        Look at the bottom right corner to see the widget.
      </p>

      <ChatWidget />

    </main>
  );
}