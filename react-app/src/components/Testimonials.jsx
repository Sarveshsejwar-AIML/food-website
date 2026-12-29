import { useEffect, useState } from 'react';

const REVIEWS = [
  { id: 1, text: 'The best veggie burger in town. We come every Friday.', author: 'Priya S.' },
  { id: 2, text: 'Warm service, fresh food and the lava cake is unreal.', author: 'Daniel M.' },
  { id: 3, text: 'Perfect spot for family dinners. The kids love the pasta.', author: 'Aisha K.' },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const review = REVIEWS[index];

  return (
    <section id="reviews" className="testimonials" aria-labelledby="rev-title">
      <h2 id="rev-title">What guests say</h2>
      <blockquote>
        <p>{'"' + review.text + '"'}</p>
        <cite>{review.author}</cite>
      </blockquote>
      <div className="dots">
        {REVIEWS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-label={'Show review ' + (i + 1)}
            className={i === index ? 'dot active' : 'dot'}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
