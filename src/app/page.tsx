// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-900 text-white min-h-screen flex flex-col justify-center items-center text-center">
      <h1 className="text-6xl font-extrabold">InnoTech Solutions</h1>
      <p className="mt-4 max-w-lg text-gray-400">
        Driving innovation with modern software, AI solutions, and scalable technology.
      </p>
      <a href="/about" className="mt-6 px-6 py-3 bg-purple-600 rounded-lg hover:bg-purple-700">
        Learn More
      </a>
    </main>
  );
}
