import { useState } from "react";
import { useBlogs } from "../hooks/useBlogs";
import { useCreateBlog } from "@/hooks/useCreateBlog";
import type { Blog } from "../types/blog";
import BlogDetails from "./BlogDetails";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function timeAgo(dateISO: string) {
  const diff = Date.now() - new Date(dateISO).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins} mins ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hours ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
}

function getCategoryTag(category: string) {
  const cat = category.toUpperCase();
  if (cat.includes("FINANCE") || cat.includes("FINTECH")) return "Finance";
  if (cat.includes("CAREER")) return "Study Tips";
  if (cat.includes("REGULATIONS") || cat.includes("TAX")) return "Taxation";
  if (cat.includes("SKILLS")) return "Development";
  return "Featured";
}


export default function BlogsPage() {
  const { data, isLoading, isError } = useBlogs();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const { mutateAsync, isPending, error: createError } = useCreateBlog();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [category, setCategory] = useState("FINANCE");
  const [content, setContent] = useState("");

  const blogs = data ?? [];
  const activeBlog: Blog | undefined =
    blogs.find((b) => b.id === activeId) ?? blogs[0];

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    await mutateAsync({
      title,
      description,
      coverImage,
      category: category
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      date: new Date().toISOString(),
      content,
    });
    setTitle("");
    setDescription("");
    setCoverImage("");
    setCategory("FINANCE");
    setContent("");
    setShowCreate(false);
  }

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 font-sans">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900">
              <div className="h-6 w-6 text-[#4f46e5]">
                {/* Simple Icon placeholder matching mockup vibe */}
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-2.5 1.25L12 16l7.5-3.75-2.5-1.25-5 2.5z" />
                </svg>
              </div>
              <span className="uppercase">CA MONK</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-slate-500">
            <a href="#" className="hover:text-[#4f46e5] transition-colors">Tools</a>
            <a href="#" className="hover:text-[#4f46e5] transition-colors">Practice</a>
            <a href="#" className="hover:text-[#4f46e5] transition-colors">Events</a>
            <a href="#" className="hover:text-[#4f46e5] transition-colors">Job Board</a>
            <a href="#" className="hover:text-[#4f46e5] transition-colors">Points</a>
          </nav>

          {/* Profile Action */}
          <Button className="bg-[#5850ec] hover:bg-[#4f46e5] text-white rounded-md text-xs px-5 py-2 font-medium shadow-sm transition-all">
            Profile
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-[40px] md:text-5xl font-extrabold tracking-tight text-slate-950 mb-4">
            CA Monk Blog
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-500 leading-relaxed font-light">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              variant="outline"
              className="border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              onClick={() => setShowCreate(v => !v)}
            >
              {showCreate ? "Close Editor" : "Write a Blog"}
            </Button>
          </div>

          {/* Create Form (collapsible) */}
          {showCreate && (
            <div className="mt-8 text-left max-w-2xl mx-auto border rounded-xl p-6 shadow-sm bg-slate-50/50">
              <h3 className="font-semibold text-lg mb-4">Create New Article</h3>
              <form className="space-y-4" onSubmit={onCreate}>
                <Input placeholder="Article Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                <Input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
                <Input placeholder="Cover Image URL" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} required />
                <Input placeholder="Category (e.g. Finance)" value={category} onChange={(e) => setCategory(e.target.value)} />
                <Textarea placeholder="Article content..." value={content} onChange={(e) => setContent(e.target.value)} rows={5} required />
                {createError && <p className="text-sm text-red-500">{(createError as Error).message}</p>}
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setShowCreate(false)}>Cancel</Button>
                  <Button type="submit" disabled={isPending}>{isPending ? "Publishing..." : "Publish"}</Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* Main Layout */}
      <main className="mx-auto max-w-[1240px] px-4 md:px-6 w-full pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-12 items-start">

          {/* Left Sidebar: Latest Articles */}
          <aside className="sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900">Latest Articles</h2>
            </div>

            <div className="flex flex-col gap-4">
              {isLoading && (
                <div className="p-4 text-center text-slate-500 text-sm">Loading articles...</div>
              )}
              {isError && (
                <div className="p-4 text-center text-red-500 text-sm">Failed to load articles.</div>
              )}

              {!isLoading && !isError && blogs.map((b) => {
                const isActive = activeId === b.id || (!activeId && activeBlog?.id === b.id);
                const categoryName = b.category?.[0] || 'Blog';

                return (
                  <div
                    key={b.id}
                    onClick={() => setActiveId(b.id)}
                    className={`
                       group cursor-pointer relative p-5 rounded-xl border transition-all duration-200 ease-in-out
                       ${isActive
                        ? 'bg-white border-[#4f46e5]/30 shadow-md ring-1 ring-[#4f46e5]/10'
                        : 'bg-white border-transparent hover:border-slate-200 hover:shadow-sm hover:bg-slate-50/50'
                      }
                     `}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-6 bottom-6 w-1 bg-[#4f46e5] rounded-r-full" />
                    )}

                    <div className="pl-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#4f46e5]">
                            {categoryName}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">{timeAgo(b.date)}</span>
                      </div>

                      <h3 className={`font-bold text-[15px] leading-snug mb-2 ${isActive ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'}`}>
                        {b.title}
                      </h3>

                      <div className="mt-3">
                        <span className={`
                            inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium
                            ${isActive ? 'bg-slate-100 text-slate-600' : 'bg-slate-100 text-slate-500'}
                          `}>
                          {getCategoryTag(categoryName)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* Right Content: Blog Details */}
          <section className="min-w-0">
            {activeBlog ? <BlogDetails blog={activeBlog} /> : (
              <div className="text-center py-20 text-slate-400">Select an article to read</div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0f172a] text-white pt-16 pb-8">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 font-bold text-xl mb-6">
                <div className="h-6 w-6 bg-white/10 rounded flex items-center justify-center text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-2.5 1.25L12 16l7.5-3.75-2.5-1.25-5 2.5z" /></svg>
                </div>
                <span>CA MONK</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                Empowering the next generation of financial leaders with tools, community, and knowledge.
                Start your journey with us today.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-sm tracking-widest text-slate-500 uppercase mb-6">Resources</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Webinars</a></li>
                <li><a href="#" className="hover:text-white transition">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition">Interviews</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm tracking-widest text-slate-500 uppercase mb-6">Platform</h4>
              <ul className="space-y-3 text-sm text-slate-300">
                <li><a href="#" className="hover:text-white transition">Job Board</a></li>
                <li><a href="#" className="hover:text-white transition">Practice Tests</a></li>
                <li><a href="#" className="hover:text-white transition">Mentorship</a></li>
                <li><a href="#" className="hover:text-white transition">Events</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2024 CA Monk. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
