import { Leaf, Heart, Sun } from 'lucide-react';

export default function AboutUs() {
  return <main className="about-page">
    <p className="eyebrow">OUR STORY</p>
    <h1>Growing happiness, one plant at a time.</h1>
    <p>Paradise Nursery helps everyone bring the calm and beauty of nature into their homes. We curate healthy, beautiful houseplants for beginners and experienced plant lovers alike.</p>
    <div className="value-grid">
      <article><Leaf /><h3>Thoughtfully chosen</h3><p>Plants selected for beauty, quality, and everyday living.</p></article>
      <article><Heart /><h3>Care that matters</h3><p>Friendly guidance to help your plants thrive.</p></article>
      <article><Sun /><h3>Greener spaces</h3><p>Making it easier to create a home full of life.</p></article>
    </div>
  </main>;
}