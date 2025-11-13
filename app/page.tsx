import Hero from '@/components/Hero';

export default function Page() {
  return (
    <main>
      <Hero />
      <section id="gallery" aria-label="Gallery preview" className="gallery-placeholder">
        <div className="container">
          <h2>Featured Gallery</h2>
          <p>Curated collections arriving soon.</p>
        </div>
      </section>
    </main>
  );
}
