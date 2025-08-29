'use client';

import React, { useMemo, useState } from 'react';
import OutfitCard, { Suggestion } from '@/components/OutfitCard';

type Occasion = 'casual' | 'office' | 'party' | 'workout' | 'date';
type Style = 'femme' | 'masc' | 'androgynous';

export default function Home() {
  const [occasion, setOccasion] = useState<Occasion>('casual');
  const [style, setStyle] = useState<Style>('femme');
  const [tempC, setTempC] = useState<number>(30);
  const [color, setColor] = useState<string>('black');
  const [notes, setNotes] = useState<string>('');

  const suggestions = useMemo<Suggestion[]>(() => {
    const warm = tempC >= 28;
    const chilly = tempC <= 20;
    const mid = !warm && !chilly;

    const baseLayers: Record<Style, string[]> = {
      femme: ['crop tee', 'blouse', 'satin cami', 'wrap top'],
      masc: ['oversized tee', 'oxford shirt', 'polo', 'henley'],
      androgynous: ['boxy tee', 'linen shirt', 'turtleneck', 'utility vest'],
    };

    const bottoms: Record<Style, string[]> = {
      femme: warm ? ['tennis skirt', 'linen shorts'] : chilly ? ['wide-leg trousers', 'midi skirt'] : ['straight jeans', 'pleated skirt'],
      masc: warm ? ['chino shorts', 'linen pants'] : chilly ? ['wool trousers', 'dark denim'] : ['relaxed jeans', 'cargo pants'],
      androgynous: warm ? ['tailored shorts'] : chilly ? ['straight trousers'] : ['loose denim'],
    };

    const shoesByOccasion: Record<Occasion, string[]> = {
      casual: ['white sneakers', 'slides'],
      office: ['loafers', 'low block heels'],
      party: ['strappy heels', 'chunky boots'],
      workout: ['trainers', 'running shoes'],
      date: ['kitten heels', 'minimal sneakers'],
    };

    const outer = chilly ? ['light cardigan', 'cropped blazer', 'denim jacket'] : mid ? ['linen overshirt', 'bolero shrug'] : [];

    const palette = color ? `accent in ${color}` : 'neutrals';

    const fit = occasion === 'office' ? 'tailored' : occasion === 'party' ? 'elevated' : 'relaxed';

    const core: Suggestion = {
      title: 'Core Look',
      items: [
        `${fit} ${baseLayers[style][0]}`,
        bottoms[style][0],
        shoesByOccasion[occasion][0],
        ...outer.slice(0,1),
        `bag & ${palette}`
      ],
      tip: warm ? 'Choose breathable fabrics (linen, cotton).' : chilly ? 'Layer with thin knits to avoid bulk.' : 'Balance proportions (loose + fitted).',
    };

    const alt: Suggestion = {
      title: 'Alternate Vibe',
      items: [
        `${fit} ${baseLayers[style][1] || baseLayers[style][0]}`,
        bottoms[style][1] || bottoms[style][0],
        shoesByOccasion[occasion][1] || shoesByOccasion[occasion][0],
        ...outer.slice(1,2),
        'jewelry: small hoops / chain'
      ],
      tip: occasion === 'party' ? 'Add a statement piece—metallic or satin.' : 'Keep it comfy; confidence > everything.',
    };

    return [core, alt];
  }, [occasion, style, tempC, color]);

  return (
    <main className="container py-10 space-y-8">
      <header className="text-center space-y-3">
        <h1 className="text-4xl font-bold">Outfit Oracle</h1>
        <p className="opacity-80">Quick outfit ideas based on your vibe, weather, and plan.</p>
      </header>

      <section className="card grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block">
            <span className="block mb-2">Occasion</span>
            <select className="select" value={occasion} onChange={e => setOccasion(e.target.value as any)}>
              <option value="casual">Casual</option>
              <option value="office">Office</option>
              <option value="party">Party/Night out</option>
              <option value="workout">Workout</option>
              <option value="date">Date</option>
            </select>
          </label>

          <label className="block">
            <span className="block mb-2">Style</span>
            <select className="select" value={style} onChange={e => setStyle(e.target.value as any)}>
              <option value="femme">Femme</option>
              <option value="masc">Masc</option>
              <option value="androgynous">Androgynous</option>
            </select>
          </label>

          <label className="block">
            <span className="block mb-2">Temperature (°C): {tempC}</span>
            <input className="w-full" type="range" min={5} max={42} value={tempC} onChange={e => setTempC(parseInt(e.target.value))} />
          </label>

          <label className="block">
            <span className="block mb-2">Color accent</span>
            <input className="input" placeholder="e.g., black, red, pastel pink" value={color} onChange={e => setColor(e.target.value)} />
          </label>

          <label className="block">
            <span className="block mb-2">Notes (optional)</span>
            <input className="input" placeholder="e.g., prefer sneakers, no sleeveless" value={notes} onChange={e => setNotes(e.target.value)} />
          </label>
        </div>

        <div className="space-y-4">
          <div className="badge">Weather: {tempC}°C • Occasion: {occasion} • Style: {style}</div>
          <p className="text-sm opacity-75">Your notes: {notes || '—'}</p>
          {useMemo(() => (
            <div className="space-y-4">
              {suggestions.map((s, idx) => <OutfitCard key={idx} s={s} />)}
            </div>
          ), [suggestions])}
        </div>
      </section>

      <footer className="text-center opacity-70">
        <p>
          Tip: Save this as a PWA on your phone for quick outfit ideas.
        </p>
      </footer>
    </main>
  );
}
