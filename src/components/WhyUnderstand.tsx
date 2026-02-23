import React from 'react';

const WhyUnderstand: React.FC = () => (
  <section className="max-w-3xl mx-auto py-16 px-4 md:px-0">
    <div className="bg-gradient-to-br from-emerald-50 via-cyan-50 to-white rounded-3xl shadow-xl p-8 md:p-12">
      <h2 className="text-3xl md:text-4xl font-bold text-emerald-700 mb-6 text-center">
        Why should we <span className="text-cyan-600">Understand Salah?</span>
      </h2>
      <ul className="space-y-6 text-lg text-gray-700 mb-8">
        <li className="flex gap-3 items-start">
          <span className="text-emerald-500 text-2xl font-bold">•</span>
          <span>Every day, millions of Muslims whisper “Aameen” — yet walk away without understanding the very verses they prayed.</span>
        </li>
        <li className="flex gap-3 items-start">
          <span className="text-emerald-500 text-2xl font-bold">•</span>
          <span>Salah is more than ritual — it’s a divine conversation. And since it is repeated 5 times a day, it is a wonderful platform to learn Quran – the words of Allah.</span>
        </li>
        <li className="flex gap-3 items-start">
          <span className="text-emerald-500 text-2xl font-bold">•</span>
          <span>Prophet Muhammad ﷺ said: <span className="italic text-gray-900">“A person finishes their prayer, and only a tenth, a ninth, an eighth… or a half of it is written for them — depending on how much they focused and understood.”</span><br /><span className="text-sm text-gray-500">— Prophet Muhammad ﷺ (Ahmad, Abu Dawood — Sahih by Albani)</span></span>
        </li>
      </ul>
      <div className="text-center text-xl text-gray-800 font-medium mb-6">
        Let’s help our communities move closer to that <span className="font-bold text-emerald-600">100% reward</span> —<br />
        by understanding every verse, feeling every moment, and living every lesson.
      </div>
      <div className="flex flex-col items-center gap-4">
        <span className="text-lg md:text-xl text-cyan-700 font-semibold">👉 UnderstandSalah ensures every rak’ah is filled with meaning, guidance, and reward</span>
      </div>
    </div>
  </section>
);

export default WhyUnderstand;