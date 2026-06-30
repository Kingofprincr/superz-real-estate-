import React, { useState } from 'react';
import { BlogPost } from '../types';
import { Search, Calendar, User, Clock, ArrowLeft, ArrowRight, Share2, Bookmark } from 'lucide-react';
import { formatDate } from '../utils';

interface InsightsSectionProps {
  posts: BlogPost[];
}

export default function InsightsSection({ posts }: InsightsSectionProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const categories = ['All', 'Interior Architecture', 'Market Insights', 'Green Living'];

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds(prev => 
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-5xl mx-auto py-4 space-y-10" id="insights-section-container">
      {/* Conditionally render Full Article view or List Grid view */}
      {selectedPost ? (
        <div className="space-y-8 animate-fade-in text-left" id="blog-reader-view">
          {/* Back button */}
          <button 
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5A5A40] hover:text-[#2D2A26] transition-colors cursor-pointer group"
            id="back-to-blogs-btn"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            Back to Insights
          </button>

          {/* Hero Header */}
          <div className="space-y-4">
            <span className="bg-[#5A5A40] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md inline-block">
              {selectedPost.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#4A4A35] leading-tight">
              {selectedPost.title}
            </h1>

            {/* Meta bar */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-[#8E8A82] text-xs pt-2 pb-6 border-b border-[#E8E4DB]">
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-[#5A5A40]" />
                By <strong className="text-[#4A4A35] font-semibold">{selectedPost.author}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#5A5A40]" />
                {selectedPost.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#5A5A40]" />
                {selectedPost.readTime}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="h-96 w-full rounded-3xl overflow-hidden shadow-md">
            <img 
              src={selectedPost.imageUrl} 
              alt={selectedPost.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Article Body */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <p className="text-[#4A4A35] text-lg font-serif italic border-l-4 border-[#5A5A40] pl-6 leading-relaxed">
                "{selectedPost.excerpt}"
              </p>
              
              {/* Splitting paragraph blocks for layout elegance */}
              <div className="text-sm text-[#2D2A26] leading-relaxed font-sans space-y-6 whitespace-pre-line">
                {selectedPost.content}
              </div>

              {/* Tags */}
              <div className="pt-8 border-t border-[#E8E4DB] flex flex-wrap gap-2">
                {selectedPost.tags.map((tag, i) => (
                  <span key={i} className="bg-white border border-[#E8E4DB] text-[#5A5A40] text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-lg">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Sidebar actions inside reader */}
            <div className="space-y-6">
              <div className="bg-white border border-[#F0EDE8] p-6 rounded-2xl space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#4A4A35]">Like this Insight?</h4>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => toggleBookmark(selectedPost.id, e)}
                    className="flex-1 py-2 px-3 border border-[#E8E4DB] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 text-[#5A5A40] hover:bg-[#F9F7F2]"
                  >
                    <Bookmark size={14} fill={bookmarkedIds.includes(selectedPost.id) ? "currentColor" : "none"} />
                    {bookmarkedIds.includes(selectedPost.id) ? 'Saved' : 'Save'}
                  </button>
                  <button 
                    onClick={() => navigator.clipboard.writeText(window.location.href)}
                    className="p-2 border border-[#E8E4DB] rounded-lg text-[#5A5A40] hover:bg-[#F9F7F2]"
                    title="Copy article link"
                  >
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-fade-in">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 text-left">
              <span className="text-[10px] text-[#A8A49C] uppercase font-bold tracking-[0.25em]">Superz Intellectuals</span>
              <h2 className="text-3xl font-serif font-bold text-[#4A4A35]">Knowledge & Property Insights</h2>
              <p className="text-xs text-[#8E8A82]">In-depth research on luxury architectures, market yields, and sustainable estates.</p>
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="absolute left-4 top-3 text-[#5A5A40] opacity-60" size={16} />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, authors..."
                className="w-full bg-white border border-[#E8E4DB] rounded-xl pl-11 pr-4 py-2.5 text-xs outline-none text-[#2D2A26] focus:border-[#5A5A40]"
                id="blog-search-input"
              />
            </div>
          </div>

          {/* Categories bar */}
          <div className="flex flex-wrap gap-2 border-b border-[#E8E4DB] pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#5A5A40] text-white'
                    : 'bg-white border border-[#E8E4DB] text-[#5A5A40] hover:bg-[#F9F7F2]'
                }`}
                id={`blog-category-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article Grid */}
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 bg-white border border-[#F0EDE8] rounded-3xl" id="blogs-empty-state">
              <p className="text-sm text-[#8E8A82] font-semibold">No insights match your query.</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
                className="text-xs font-bold text-[#5A5A40] underline mt-2 block mx-auto"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="blogs-grid">
              {filteredPosts.map((post) => (
                <div 
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="bg-white rounded-3xl overflow-hidden border border-[#F0EDE8] hover:border-[#E8E4DB] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group"
                  id={`blog-card-${post.id}`}
                >
                  <div>
                    {/* Cover image */}
                    <div className="h-48 relative overflow-hidden bg-gray-100">
                      <img 
                        src={post.imageUrl} 
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-4 left-4 bg-white/95 text-[#4A4A35] text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1.5 rounded-md shadow-sm">
                        {post.category}
                      </span>
                      <button
                        onClick={(e) => toggleBookmark(post.id, e)}
                        className="absolute top-4 right-4 p-2 bg-white/95 text-[#5A5A40] hover:bg-[#5A5A40] hover:text-white rounded-full shadow-sm"
                        id={`bookmark-blog-btn-${post.id}`}
                      >
                        <Bookmark size={12} fill={bookmarkedIds.includes(post.id) ? "currentColor" : "none"} />
                      </button>
                    </div>

                    {/* Content details */}
                    <div className="p-6 text-left space-y-3">
                      <div className="flex items-center gap-4 text-[10px] font-bold text-[#8E8A82] uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Calendar size={11} /> {post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-base font-serif font-bold text-[#2D2A26] leading-snug group-hover:text-[#5A5A40] transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#8E8A82] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Footer read link */}
                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[#F9F7F2] text-xs font-bold text-[#5A5A40]">
                    <span>By {post.author}</span>
                    <span className="flex items-center gap-1 group-hover:text-[#2D2A26] transition-colors">
                      Read Article
                      <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
