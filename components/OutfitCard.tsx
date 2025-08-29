'use client';
import React from 'react';

export type Suggestion = {
  title: string;
  items: string[];
  tip: string;
};

export default function OutfitCard({ s }: { s: Suggestion }) {
  return (
    <div className="card shiny animate-shimmer">
      <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
      <ul className="list-disc pl-5 space-y-1 mb-3">
        {s.items.map((i, idx) => (<li key={idx}>{i}</li>))}
      </ul>
      <p className="text-sm opacity-80">💡 {s.tip}</p>
    </div>
  );
}
