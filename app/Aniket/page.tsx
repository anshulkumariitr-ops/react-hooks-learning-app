
import Link from "next/link";

export default function ReactDescription() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-lg">

        <h1 className="mb-4 text-3xl font-bold text-blue-600">
          What is React?
        </h1>

        <p className="mb-4 text-gray-700">
          React is a JavaScript library used to build user interfaces
          for websites and web applications.
        </p>

        <h2 className="mb-2 text-xl font-semibold">
          Features of React
        </h2>

        <ul className="list-disc space-y-2 pl-6 text-gray-700">
          <li>React is developed by Meta.</li>
          <li>It uses reusable components.</li>
          <li>It makes building interactive websites easier.</li>
          <li>It uses JSX to write HTML-like code in JavaScript.</li>
          <li>It uses a Virtual DOM to update the user interface efficiently.</li>
        </ul>

        <h2 className="mb-2 mt-5 text-xl font-semibold">
          Why learn React?
        </h2>

        <p className="text-gray-700">
          React helps developers create modern, fast and interactive
          web applications.
        </p>

        {/* Redirect button to To-Do page */}
        <div className="mt-8 text-center">
          <Link
            href="/todo"
            className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Go to To-Do App
          </Link>
        </div>

      </div>
    </div>
  );
}
