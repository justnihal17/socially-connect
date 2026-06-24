import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, Share2, CornerDownRight, Tag, Mail, Sparkles, ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogDetail() {
  const { blogId } = useParams<{ blogId: string }>();

  const post = blogId ? BLOG_POSTS.find(p => p.id === blogId) : null;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Get other blog posts as potential related reading
  const relatedPosts = BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <div className="relative overflow-hidden bg-brand-black text-white min-h-screen pt-24 pb-16">
      
      {/* Background elements */}
      <div className="absolute top-[8%] left-[-10%] w-96 h-96 bg-brand-indigo/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-[45%] right-[-15%] w-[500px] h-[500px] bg-brand-purple/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none" />

      {/* Back to Blog Listing */}
      <Container className="mb-8 relative z-10">
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-xs font-mono text-brand-muted hover:text-white transition-colors duration-200 group"
          id="back-to-blog-btn"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          <span>Back to All Industry Insights</span>
        </Link>
      </Container>

      {/* Layout wrapper */}
      <section className="relative z-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content column */}
            <article className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Category, Read details, date */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 px-3 py-1 rounded-full uppercase tracking-wider">
                  {post.category}
                </span>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-brand-muted">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.publishDate}</span>
                </div>
                <span className="text-brand-muted/50">&bull;</span>
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-brand-muted">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Title display */}
              <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight max-w-4xl">
                {post.title}
              </h1>

              {/* Author bio row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-y border-glass/45 py-5 my-3">
                <div className="flex items-center gap-3">
                  <img src={post.author.avatarUrl} alt={post.author.name} className="w-10 h-10 rounded-full border border-glass" referrerPolicy="no-referrer" />
                  <div>
                    <span className="font-sans text-[10px] text-brand-muted block uppercase leading-none">Primary Contributor</span>
                    <h4 className="font-display font-semibold text-xs text-white mt-1">{post.author.name}</h4>
                    <span className="font-sans text-[10px] text-brand-muted">{post.author.role}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="p-2 gap-1.5" onClick={() => { alert('Article reference copied to clipboard.'); }}>
                    <Share2 className="w-3.5 h-3.5 text-brand-indigo" />
                    <span className="font-mono text-[10px]">Copy Reference</span>
                  </Button>
                </div>
              </div>

              {/* Banner image */}
              <div className="relative h-64 sm:h-[350px] w-full overflow-hidden rounded-2xl border border-glass mb-4">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover object-center" referrerPolicy="no-referrer" />
              </div>

              {/* Deep Markdown Content elements */}
              <div className="font-sans text-brand-silver text-sm sm:text-base leading-relaxed flex flex-col gap-6 pt-4" id="blog-markdown-content-body">
                {post.content.trim().split("\n\n").map((para, i) => {
                  const cleaned = para.trim();
                  
                  if (cleaned.startsWith("###")) {
                    return (
                      <h3 key={i} className="font-display font-bold text-xl sm:text-2xl text-white mt-6 border-b border-glass pb-2">
                        {cleaned.replace("###", "").trim()}
                      </h3>
                    );
                  }

                  if (cleaned.startsWith("-")) {
                    return (
                      <ul key={i} className="flex flex-col gap-3.5 pl-6 my-2 list-none">
                        {cleaned.split("\n").map((li, liIdx) => (
                          <li key={liIdx} className="flex items-start gap-2 text-sm sm:text-base text-brand-muted leading-relaxed">
                            <CornerDownRight className="w-4 h-4 text-brand-indigo mt-1 shrink-0" />
                            <span>{li.replace("-", "").trim()}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return (
                    <p key={i} className="text-brand-muted leading-relaxed">
                      {cleaned}
                    </p>
                  );
                })}
              </div>

            </article>

            {/* Right Sticky Sidebar Contact CTA & Related Guides */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-8">
              
              {/* Sales briefcase conversion card */}
              <Card className="p-8 bg-brand-slate border-brand-indigo/15 flex flex-col gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-indigo/5 blur-xl rounded-full" />
                <div className="p-3 bg-brand-indigo/10 border border-brand-indigo/25 text-brand-indigo rounded-xl w-fit">
                  <Sparkles className="w-5 h-5 text-brand-indigo" />
                </div>
                <h4 className="font-display font-medium text-lg text-white">Let us help audit your metrics</h4>
                <p className="font-sans text-brand-muted text-xs sm:text-sm leading-relaxed">
                  We formulate completely customized growth strategies listing deliverables and conversion blueprints for qualified DTC brands and business operations.
                </p>
                <Link to="/contact">
                  <Button variant="solid" size="sm" className="w-full justify-center" icon={ArrowRight}>
                    Order Dynamic Strategy Brief
                  </Button>
                </Link>
              </Card>

              {/* Related posts references container */}
              <div className="flex flex-col gap-4">
                <span className="font-mono text-[9px] text-brand-indigo uppercase tracking-widest block pl-2">
                  Related Readings
                </span>
                <div className="flex flex-col gap-4">
                  {relatedPosts.map((rel) => (
                    <Card key={rel.id} className="p-5 hover:border-brand-indigo/35 transition-colors duration-200">
                      <span className="font-mono text-[9px] text-brand-muted block mb-1">
                        {rel.publishDate}
                      </span>
                      <h5 className="font-display font-semibold text-sm text-white mb-2 leading-snug hover:text-brand-indigo transition-colors duration-200">
                        <Link to={`/blog/${rel.id}`}>{rel.title}</Link>
                      </h5>
                      <p className="font-sans text-brand-muted text-[11px] leading-relaxed truncate">
                        {rel.excerpt}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </Container>
      </section>

    </div>
  );
}
