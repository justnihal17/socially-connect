import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { BLOG_POSTS, BlogPost } from '../data/blogData';
import { Link } from 'react-router-dom';
import { Search, Compass, BookOpen, ArrowRight, User } from 'lucide-react';

const CATEGORIES = [
  { name: "All Articles", key: "all" },
  { name: "Performance & Growth", key: "growth" },
  { name: "Visual Branding", key: "branding" },
  { name: "Technical Guides", key: "technical" },
  { name: "Social Playbooks", key: "social" }
];

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = activeCategory === "all" || post.categoryKey === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPost = BLOG_POSTS.find(p => p.isFeatured);

  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      
      {/* Background decorations */}
      <div className="absolute top-[10%] left-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeader
          tagline="Knowledge Columnist"
          title="Digital connections blueprinting and insights"
          description="Read through detailed industry teardowns, performance optimizations, organic reach formulas, and corporate playbook concepts."
        />

        {/* Real-time search and category filter controls block */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-glass/40">
          
          {/* Categories Tab buttons */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0" id="blog-category-filters">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <span key={cat.key}>
                  <Button
                    variant={isActive ? "solid" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(cat.key)}
                    className="whitespace-nowrap shrink-0 text-xs font-semibold"
                  >
                    {cat.name}
                  </Button>
                </span>
              );
            })}
          </div>

          {/* Search Box inputs */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search detailed guides..."
              className="w-full bg-brand-slate border border-glass focus:border-brand-indigo hover:border-brand-indigo/50 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-0 transition-all duration-300 placeholder:text-brand-muted"
              id="blog-search-input"
            />
            <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Featured article layer Highlight container */}
        {featuredPost && searchQuery === "" && activeCategory === "all" && (
          <div className="mb-14" id="blog-featured-article-hub">
            <span className="font-mono text-[9px] text-brand-indigo uppercase tracking-widest block mb-4">★ Monthly Anchor Feature</span>
            
            <Card className="p-0 overflow-hidden bg-gradient-to-br from-brand-slate to-brand-slate-light border border-brand-indigo/25 hover:border-brand-indigo/45 transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Featured cover image */}
                <div className="lg:col-span-7 h-64 sm:h-80 md:h-[380px] relative overflow-hidden bg-brand-dark">
                  <img 
                    src={featuredPost.imageUrl} 
                    alt={featuredPost.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-101"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
                  <span className="absolute top-4 left-4 bg-brand-indigo text-white font-mono text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Featured text container */}
                <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                  <div className="flex flex-col gap-4">
                    <span className="font-mono text-[10px] text-brand-muted uppercase">
                      {featuredPost.publishDate} &bull; {featuredPost.readTime}
                    </span>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                      {featuredPost.title}
                    </h3>
                    <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-glass/40 flex items-center justify-between gap-4 mt-6">
                    <div className="flex items-center gap-2.5">
                      <img src={featuredPost.author.avatarUrl} alt={featuredPost.author.name} className="w-8 h-8 rounded-full border border-glass" referrerPolicy="no-referrer" />
                      <div>
                        <h5 className="font-display font-semibold text-xs text-white">{featuredPost.author.name}</h5>
                        <p className="font-sans text-[9px] text-brand-muted">{featuredPost.author.role}</p>
                      </div>
                    </div>

                    <Link to={`/blog/${featuredPost.id}`}>
                      <Button variant="solid" size="sm" className="text-xs" icon={ArrowRight}>
                        Read Anchor Guide
                      </Button>
                    </Link>
                  </div>
                </div>

              </div>
            </Card>
          </div>
        )}

        {/* Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16" id="blog-listing-cards-grid">
          {filteredPosts.filter(p => !p.isFeatured || searchQuery !== "" || activeCategory !== "all").map((post) => (
            <Card key={post.id} className="group flex flex-col justify-between h-full hover:border-brand-indigo/30 transition-all duration-300">
              <div>
                {/* Card thumbnail photo */}
                <div className="relative h-48 w-full overflow-hidden bg-brand-dark">
                  <img 
                    src={post.imageUrl} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />
                  <span className="absolute top-4 left-4 bg-brand-black/80 backdrop-blur-md border border-glass text-slate-300 font-mono text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>

                {/* Card Text parameters */}
                <div className="p-6 sm:p-8">
                  <span className="font-mono text-[10px] text-brand-muted uppercase block mb-2">
                    {post.publishDate} &bull; {post.readTime}
                  </span>
                  <h4 className="font-display font-bold text-lg text-white mb-2 group-hover:text-brand-indigo transition-colors duration-200">
                    {post.title}
                  </h4>
                  <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Author footer specifications */}
              <div className="p-6 sm:p-8 pt-0 border-t border-glass/35 mt-auto flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 pt-3">
                  <img src={post.author.avatarUrl} alt={post.author.name} className="w-7 h-7 rounded-full object-cover object-center border border-glass" referrerPolicy="no-referrer" />
                  <div>
                    <h5 className="font-display font-semibold text-[11px] text-white leading-none">{post.author.name}</h5>
                    <span className="font-sans text-[8px] text-brand-muted block mt-0.5">{post.author.role}</span>
                  </div>
                </div>

                <Link to={`/blog/${post.id}`}>
                  <Button variant="outline" size="sm" className="text-xs shrink-0" icon={ArrowRight}>
                    Read Article
                  </Button>
                </Link>
              </div>

            </Card>
          ))}
        </div>

        {/* Empty status check */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16 flex flex-col items-center gap-4 border border-glass rounded-2xl bg-brand-slate" id="blog-empty-state">
            <Compass className="w-10 h-10 text-brand-indigo animate-spin" />
            <h4 className="font-display font-semibold text-lg text-white">No industry teardowns found</h4>
            <p className="font-sans text-brand-muted text-xs max-w-xs leading-relaxed">
              We couldn't locate matching insights. Modify your search query or reset the category filters.
            </p>
            <Button variant="outline" size="sm" onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}>
              Reset Filters
            </Button>
          </div>
        )}

        {/* Bottom newsletter opt-in */}
        <Card className="p-8 sm:p-12 bg-brand-slate border-brand-indigo/15 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute bottom-[-10%] left-[-5%] w-24 h-24 bg-brand-indigo/10 blur-xl rounded-full" />
          <div className="flex flex-col gap-2 max-w-md">
            <h4 className="font-display font-bold text-lg sm:text-xl text-white">Subscribe to our weekly corporate briefing</h4>
            <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
              We publish raw social frameworks and performance analysis once a week directly from our internal team meetings. No sales material included.
            </p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto max-w-sm">
            <input 
              type="email" 
              placeholder="Your professional email" 
              className="w-full bg-brand-black border border-glass rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-indigo placeholder:text-brand-muted transition-colors duration-200"
              required
            />
            <Button variant="solid" size="md" className="shrink-0">
              Join briefing
            </Button>
          </div>
        </Card>

      </Container>
    </div>
  );
}
