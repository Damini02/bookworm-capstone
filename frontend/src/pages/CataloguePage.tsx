import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { listBooks } from '../api/bookApi';
import { getCategories } from '../api/userApi';
import type { Book } from '../types';
import BookCard from '../components/BookCard';
import { useCart } from '../context/CartContext';

const SORT_OPTIONS = [
  { value: 'newest',    label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc',label: 'Price: High → Low' },
  { value: 'rating',    label: 'Top Rated' },
];

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const { addItem } = useCart();

  const search     = searchParams.get('search') || '';
  const categoryId = searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined;
  const sort       = searchParams.get('sort') || 'newest';
  const page       = Number(searchParams.get('page') || 0);

  const fetchBooks = useCallback(() => {
    setLoading(true);
    listBooks({ search: search || undefined, categoryId, sort, page, size: 10 })
      .then(({ data }) => {
        setBooks(data.content);
        setTotalPages(data.totalPages);
        setTotalElements(data.totalElements);
      })
      .finally(() => setLoading(false));
  }, [search, categoryId, sort, page]);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);
  useEffect(() => { getCategories().then(({ data }) => setCategories(data)).catch(() => {}); }, []);

  const setParam = (key: string, value: string | undefined) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value); else next.delete(key);
    next.set('page', '0');
    setSearchParams(next);
  };

  const handleAddToCart = async (bookId: number) => {
    await addItem(bookId);
    setToast('Added to cart!');
    setTimeout(() => setToast(''), 2000);
  };

  const activeCategoryName = categories.find((c) => c.id === categoryId)?.name || 'All Books';

  return (
    <div className="flex min-h-[calc(100vh-56px)] bg-[#0f1117]">

      {/* ── Left Sidebar ── */}
      <aside className="w-56 flex-shrink-0 bg-[#1a1d2e] border-r border-[#252840] hidden md:flex flex-col py-4 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto">
        <div className="px-4 mb-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8b8fa8]">Categories</p>
        </div>

        {/* All Books */}
        <button
          onClick={() => setParam('categoryId', undefined)}
          className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
            !categoryId
              ? 'bg-[#e94560] text-white'
              : 'text-[#8b8fa8] hover:bg-[#252840] hover:text-white'
          }`}
        >
          <span>All Books</span>
          {!categoryId && <span className="text-[10px] opacity-70">{totalElements}</span>}
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setParam('categoryId', String(cat.id))}
            className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center justify-between ${
              categoryId === cat.id
                ? 'bg-[#e94560] text-white'
                : 'text-[#8b8fa8] hover:bg-[#252840] hover:text-white'
            }`}
          >
            <span>{cat.name}</span>
          </button>
        ))}
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 px-5 py-5 overflow-y-auto">

        {/* Top filter bar */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          {/* Search */}
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b8fa8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setParam('search', e.target.value || undefined)}
              placeholder="Search title or author…"
              className="w-full bg-[#1a1d2e] border border-[#333652] rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-[#555870] focus:outline-none focus:border-[#e94560] transition-colors"
            />
          </div>

          {/* Mobile category dropdown */}
          <select
            value={categoryId ?? ''}
            onChange={(e) => setParam('categoryId', e.target.value || undefined)}
            className="md:hidden bg-[#1a1d2e] border border-[#333652] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#e94560]"
          >
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setParam('sort', e.target.value)}
            className="bg-[#1a1d2e] border border-[#333652] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#e94560]"
          >
            {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          {(search || categoryId) && (
            <button onClick={() => setSearchParams({})}
              className="text-sm border border-[#e94560] text-[#e94560] hover:bg-[#e94560] hover:text-white px-3 py-2 rounded-lg transition-colors">
              ✕ Clear
            </button>
          )}

          <span className="ml-auto text-xs text-[#8b8fa8] hidden sm:block">
            {totalElements} book{totalElements !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Section heading */}
        <h2 className="text-lg font-bold text-white mb-4">{activeCategoryName}</h2>

        {/* Book list */}
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="bg-[#1a1d2e] border border-[#252840] rounded-xl h-36 animate-pulse" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-[#8b8fa8]">
            <svg className="w-14 h-14 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <p className="text-lg font-medium">No books found</p>
            <p className="text-sm mt-1">Try different search terms or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} onAddToCart={handleAddToCart} layout="list" />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            <button
              onClick={() => setParam('page', String(page - 1))}
              disabled={page === 0}
              className="px-3 py-1.5 rounded-lg text-sm bg-[#1a1d2e] border border-[#333652] text-[#8b8fa8] hover:border-[#e94560] hover:text-white disabled:opacity-30 transition-colors"
            >
              ‹ Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button key={i} onClick={() => setParam('page', String(i))}
                className={`w-9 h-9 rounded-lg text-sm transition-colors ${
                  i === page ? 'bg-[#e94560] text-white' : 'bg-[#1a1d2e] border border-[#333652] text-[#8b8fa8] hover:border-[#e94560] hover:text-white'
                }`}>
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setParam('page', String(page + 1))}
              disabled={page === totalPages - 1}
              className="px-3 py-1.5 rounded-lg text-sm bg-[#1a1d2e] border border-[#333652] text-[#8b8fa8] hover:border-[#e94560] hover:text-white disabled:opacity-30 transition-colors"
            >
              Next ›
            </button>
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg text-sm z-50">
          {toast}
        </div>
      )}
    </div>
  );
}
