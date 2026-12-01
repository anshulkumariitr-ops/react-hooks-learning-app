
"use client";

import { useState, useEffect, useRef, useMemo, useReducer } from "react";

type Tab = "useState" | "useEffect" | "useRef" | "useMemo" | "useReducer";

function reducer(count: number, action: string) {
  if (action === "increase") return count + 1;
  if (action === "decrease") return count - 1;
  if (action === "reset") return 0;
  return count;
}

export default function Home() {
  // useState
  const [activeTab, setActiveTab] = useState<Tab>("useState");
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // useEffect
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  // useRef
  const inputRef = useRef<HTMLInputElement>(null);

  // useMemo
  const [search, setSearch] = useState("");

  const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes", "Pineapple"];

  const filteredFruits = useMemo(() => {
    return fruits.filter((fruit) =>
      fruit.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  // useReducer
  const [reducerCount, dispatch] = useReducer(reducer, 0);

  // Effect: update browser title
  useEffect(() => {
    document.title = "React Hooks Playground";

    return () => {
      document.title = "Next.js App";
    };
  }, []);

  // Effect: timer with cleanup
  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [running]);

  const tabs: Tab[] = [
    "useState",
    "useEffect",
    "useRef",
    "useMemo",
    "useReducer",
  ];

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-800">
      <div className="mx-auto max-w-4xl">

        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-blue-700">
            React Hooks Playground
          </h1>
          <p className="mt-2 text-slate-600">
            Learn React Hooks by practising!
          </p>
        </header>

        {/* Navigation */}
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-4 py-2 font-semibold ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-700 hover:bg-blue-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-md">

          {/* useState */}
          {activeTab === "useState" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold">useState Hook</h2>
              <p className="mb-6 text-slate-600">
                useState stores information and updates the screen.
              </p>

              <div className="rounded-xl bg-blue-50 p-6 text-center">
                <p className="text-lg">Your Count</p>
                <h3 className="my-4 text-5xl font-bold text-blue-700">
                  {count}
                </h3>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setCount(count + 1)}
                    className="rounded-lg bg-green-600 px-5 py-2 text-white"
                  >
                    Increase
                  </button>

                  <button
                    onClick={() => setCount(count - 1)}
                    className="rounded-lg bg-red-500 px-5 py-2 text-white"
                  >
                    Decrease
                  </button>

                  <button
                    onClick={() => setCount(0)}
                    className="rounded-lg bg-slate-600 px-5 py-2 text-white"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="mb-2 font-bold">Your Name</h3>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border p-3"
                />
                <p className="mt-3">
                  Hello, <strong>{name || "Student"}!</strong>
                </p>
              </div>

              <p className="mt-5 rounded-lg bg-slate-100 p-4 text-sm">
                Try clicking Increase and Decrease. Notice how React updates
                the screen whenever the state changes.
              </p>
            </div>
          )}

          {/* useEffect */}
          {activeTab === "useEffect" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold">useEffect Hook</h2>
              <p className="mb-6 text-slate-600">
                useEffect handles side effects such as timers and API calls.
              </p>

              <div className="rounded-xl bg-purple-50 p-6 text-center">
                <p className="text-lg">Timer</p>
                <h3 className="my-5 text-5xl font-bold text-purple-700">
                  {seconds} sec
                </h3>

                <button
                  onClick={() => setRunning(!running)}
                  className="rounded-lg bg-purple-600 px-6 py-2 text-white"
                >
                  {running ? "Pause Timer" : "Start Timer"}
                </button>

                <button
                  onClick={() => {
                    setRunning(false);
                    setSeconds(0);
                  }}
                  className="ml-3 rounded-lg bg-slate-600 px-6 py-2 text-white"
                >
                  Reset
                </button>
              </div>

              <p className="mt-5 rounded-lg bg-slate-100 p-4 text-sm">
                Try starting and pausing the timer. The useEffect Hook starts
                an interval and cleans it up when the timer is paused.
              </p>
            </div>
          )}

          {/* useRef */}
          {activeTab === "useRef" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold">useRef Hook</h2>
              <p className="mb-6 text-slate-600">
                useRef can access an HTML element directly.
              </p>

              <input
                ref={inputRef}
                placeholder="Click the button to focus here"
                className="w-full rounded-lg border p-3"
              />

              <button
                onClick={() => inputRef.current?.focus()}
                className="mt-4 rounded-lg bg-orange-500 px-6 py-2 text-white"
              >
                Focus Input
              </button>

              <p className="mt-5 rounded-lg bg-slate-100 p-4 text-sm">
                Click Focus Input. Your cursor will automatically move into
                the input box.
              </p>
            </div>
          )}

          {/* useMemo */}
          {activeTab === "useMemo" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold">useMemo Hook</h2>
              <p className="mb-6 text-slate-600">
                useMemo remembers the result of a calculation until its
                dependencies change.
              </p>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search fruits..."
                className="mb-4 w-full rounded-lg border p-3"
              />

              <div className="grid grid-cols-2 gap-3">
                {filteredFruits.map((fruit) => (
                  <div
                    key={fruit}
                    className="rounded-lg bg-green-50 p-4 font-semibold"
                  >
                    🍎 {fruit}
                  </div>
                ))}
              </div>

              {filteredFruits.length === 0 && (
                <p className="mt-4 text-red-500">No fruits found!</p>
              )}

              <p className="mt-5 rounded-lg bg-slate-100 p-4 text-sm">
                Search for Mango, Apple or Banana. The filtered list is
                calculated using useMemo.
              </p>
            </div>
          )}

          {/* useReducer */}
          {activeTab === "useReducer" && (
            <div>
              <h2 className="mb-2 text-2xl font-bold">useReducer Hook</h2>
              <p className="mb-6 text-slate-600">
                useReducer manages state using actions and a reducer function.
              </p>

              <div className="rounded-xl bg-pink-50 p-6 text-center">
                <h3 className="my-4 text-5xl font-bold text-pink-700">
                  {reducerCount}
                </h3>

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => dispatch("increase")}
                    className="rounded-lg bg-green-600 px-5 py-2 text-white"
                  >
                    Increase
                  </button>

                  <button
                    onClick={() => dispatch("decrease")}
                    className="rounded-lg bg-red-500 px-5 py-2 text-white"
                  >
                    Decrease
                  </button>

                  <button
                    onClick={() => dispatch("reset")}
                    className="rounded-lg bg-slate-600 px-5 py-2 text-white"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <p className="mt-5 rounded-lg bg-slate-100 p-4 text-sm">
                Here, dispatch sends an action to the reducer function.
                The reducer decides how the count should change.
              </p>
            </div>
          )}

        </section>

        <footer className="mt-6 text-center text-sm text-slate-500">
          Keep practising! Learn one React Hook at a time.
        </footer>
      </div>
    </main>
  );
}
