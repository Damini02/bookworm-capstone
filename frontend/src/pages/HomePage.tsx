import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listBooks } from '../api/bookApi';
import { getCategories } from '../api/userApi';
import type { Book } from '../types';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';

const CAT_ICONS: Record<string, string> = {
  Fiction: '📖',
  Technology: '💻',
  'Self-Help': '🌱',
  Finance: '💰',
  Productivity: '⚡',
  Biography: '👤',
};

function SectionHeader({ title, link }: { title: string; link: string }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 bg-[#e94560] rounded-full" />
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
      <Link to={link} className="text-sm text-[#e94560] hover:text-[#c73652] transition-colors">View all →</Link>
    </div>
  );
}

export default function HomePage() {
  const [recommended, setRecommended] = useState<Book[]>([]);
  const [bestsellers, setBestsellers] = useState<Book[]>([]);
  const [newLaunches, setNewLaunches]  = useState<Book[]>([]);
  const [categories,  setCategories]   = useState<{ id: number; name: string }[]>([]);
  const [loading, setLoading]          = useState(true);
  const { addItem } = useCart();
  const navigate    = useNavigate();

  useEffect(() => {
    Promise.all([
      listBooks({ featured: true, sort: 'rating', size: 5 }),
      listBooks({ sort: 'rating',  size: 5 }),
      listBooks({ sort: 'newest',  size: 5 }),
      getCategories(),
    ]).then(([recRes, bsRes, nlRes, catRes]) => {
      setRecommended(recRes.data.content);
      setBestsellers(bsRes.data.content);
      setNewLaunches(nlRes.data.content);
      setCategories(catRes.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleAddToCart = async (bookId: number) => { await addItem(bookId); };

  const SkeletonList = () => (
    <div className="space-y-4">
      {[0,1,2].map((i) => (
        <div key={i} className="bg-[#1a1d2e] border border-[#252840] rounded-xl h-36 animate-pulse" />
      ))}
    </div>
  );

  return (
    <div className="bg-[#0f1117] min-h-screen">

      {/* ── Hero Banner ── */}
      <section className="bg-[#1a1d2e] border-b border-[#252840]">
        <div className="max-w-6xl mx-auto px-5 py-12 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#e94560]/10 border border-[#e94560]/30 rounded-full px-4 py-1 mb-4">
              <span className="w-2 h-2 bg-[#e94560] rounded-full" />
              <span className="text-xs text-[#e94560] font-medium">30+ books across 6 categories</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Discover Your Next<br />
              <span className="text-[#e94560]">Favourite Book</span>
            </h1>
            <p className="text-[#8b8fa8] mt-4 text-base leading-relaxed max-w-md">
              Browse thousands of titles across every genre. Free delivery on orders above ₹499.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <Link to="/catalogue" className="bg-[#e94560] hover:bg-[#c73652] text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
                Browse Catalogue
              </Link>
              <Link to="/catalogue?sort=rating" className="border border-[#333652] hover:border-[#e94560] text-[#8b8fa8] hover:text-white font-medium px-6 py-2.5 rounded-lg transition-colors">
                Top Rated
              </Link>
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 flex-shrink-0">
            {[
              { n: '30+',  label: 'Books' },
              { n: '15',   label: 'Authors' },
              { n: '6',    label: 'Genres' },
            ].map((s) => (
              <div key={s.label} className="bg-[#0f1117] border border-[#333652] rounded-xl px-5 py-4 text-center">
                <p className="text-2xl font-bold text-[#e94560]">{s.n}</p>
                <p className="text-xs text-[#8b8fa8] mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 py-8 space-y-10">

        {/* ── Shop by Category ── */}
        <section>
          <SectionHeader title="Shop by Category" link="/catalogue" />
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/catalogue?categoryId=${cat.id}`}
                className="bg-[#1a1d2e] border border-[#252840] hover:border-[#e94560] rounded-xl p-3 text-center transition-colors group">
                <div className="text-2xl mb-1">{CAT_ICONS[cat.name] || '📚'}</div>
                <p className="text-xs font-medium text-[#8b8fa8] group-hover:text-white transition-colors leading-tight">{cat.name}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── Recommended for You ── */}
        <section>
          <SectionHeader title="Recommended for You" link="/catalogue?featured=true&sort=rating" />
          {loading ? <SkeletonList /> : (
            <div className="space-y-4">
              {recommended.map((book) => (
                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} layout="list" />
              ))}
            </div>
          )}
        </section>

        {/* ── Bestsellers this Month ── */}
        <section>
          <SectionHeader title="Bestsellers this Month" link="/catalogue?sort=rating" />
          {loading ? <SkeletonList /> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {bestsellers.map((book) => (
                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} layout="grid" />
              ))}
            </div>
          )}
        </section>

        {/* ── New Launches ── */}
        <section>
          <SectionHeader title="New Launches" link="/catalogue?sort=newest" />
          {loading ? <SkeletonList /> : (
            <div className="space-y-4">
              {newLaunches.map((book) => (
                <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} layout="list" />
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
