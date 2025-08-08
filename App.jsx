import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo-concept-1.svg" alt="Lando.Strings" className="w-16 h-16" />
          <div>
            <h1 className="font-extrabold text-xl">Lando.Strings</h1>
            <div className="text-sm text-gray-600">Play with confidence. Play with Lando.Strings.</div>
          </div>
        </div>
        <a href="#contact" className="px-4 py-2 bg-forestgreen text-white rounded-lg font-bold">Order Now</a>
      </header>

      <main className="max-w-5xl mx-auto p-6 grid gap-8">
        <section className="grid md:grid-cols-2 gap-6 items-center bg-white rounded-2xl p-8 shadow">
          <div>
            <h2 className="text-3xl font-extrabold">Custom lacrosse stringing & dyeing</h2>
            <div className="mt-3 inline-block bg-gradient-to-r from-[#115e2a] to-[#0b6b2e] text-white px-3 py-1 rounded-full font-bold">
              90% of players report improvement
            </div>
            <p className="mt-4 text-gray-700">
              Premium customization to help players look sharp and play their best. Pro pockets, consistent release, and bold dye jobs.
            </p>
          </div>
          <aside className="bg-gray-50 p-4 rounded-xl">
            <strong>Order / Contact</strong>
            <div className="mt-2 text-sm">Instagram: <a href="https://instagram.com/lando.strings" target="_blank" rel="noreferrer">@lando.strings</a></div>
            <div className="mt-1 text-sm">Phone: +1 (518) 222-1945</div>
            <div className="mt-1 text-sm">Email: <a href="mailto:hafnerlandon0@gmail.com">hafnerlandon0@gmail.com</a></div>
          </aside>
        </section>

        <section className="grid md:grid-cols-3 gap-4">
          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-extrabold">Field Player Stringing</h3>
            <div className="text-lg text-forestgreen font-bold mt-2">$50</div>
            <ul className="mt-3 list-disc list-inside text-gray-700">
              <li>Premium mesh & strings included</li>
              <li>Custom pockets & release tuning</li>
              <li>Consistent hold, clean release</li>
            </ul>
          </div>
          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-extrabold">Goalie Stringing</h3>
            <div className="text-lg text-forestgreen font-bold mt-2">$60</div>
            <ul className="mt-3 list-disc list-inside text-gray-700">
              <li>Premium goalie mesh & strings included</li>
              <li>Channel & pocket setup for quick clears</li>
              <li>Professional, game-ready feel</li>
            </ul>
          </div>
          <div className="p-6 bg-white rounded-xl shadow">
            <h3 className="font-extrabold">Custom Stick Dyeing</h3>
            <div className="text-lg text-forestgreen font-bold mt-2">$10</div>
            <ul className="mt-3 list-disc list-inside text-gray-700">
              <li>Custom colors & designs</li>
              <li>High-quality dye process</li>
              <li>Durable finish for gameplay</li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto p-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Lando.Strings — All rights reserved
      </footer>
    </div>
  );
}