import { useState } from "react";
import { useBlogs } from "../hooks/useBlogs";
import { useCreateBlog } from "@/hooks/useCreateBlog";
import type { Blog } from "../types/blog";
import BlogDetails from "./BlogDetails";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
  return `${days} days ago`;
}

export default function BlogsPage() {
  const { data, isLoading, isError, error } = useBlogs();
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
    <div className="min-h-screen bg-[#f6f7fb] text-[#0f172a]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <div className="h-8 w-8 rounded-lg bg-[#4f46e5] shadow-sm" />
            <span>CA MONK</span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a className="transition-colors hover:text-slate-900" href="#">Tools</a>
            <a className="transition-colors hover:text-slate-900" href="#">Practice</a>
            <a className="transition-colors hover:text-slate-900" href="#">Events</a>
            <a className="transition-colors hover:text-slate-900" href="#">Job Board</a>
            <a className="transition-colors hover:text-slate-900" href="#">Points</a>
          </nav>

          <button className="inline-flex items-center rounded-md bg-[#4f46e5] px-4 py-2 text-sm font-medium text-white shadow hover:bg-[#4338ca]">
            Profile
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">CA Monk Blog</h1>
          <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
          <div className="mt-4 flex justify-center">
            <Button onClick={() => setShowCreate((v) => !v)}>
              {showCreate ? "Close" : "Create Blog"}
            </Button>
          </div>
          {showCreate ? (
            <Card className="mx-auto mt-6 w-full max-w-3xl text-left p-6">
              <form className="space-y-4" onSubmit={onCreate}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Description</label>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cover Image URL</label>
                  <Input value={coverImage} onChange={(e) => setCoverImage(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category (comma separated)</label>
                  <Input value={category} onChange={(e) => setCategory(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Content</label>
                  <Textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} required />
                </div>
                {createError ? (
                  <p className="text-sm text-red-600">{(createError as Error)?.message || "Failed to create blog"}</p>
                ) : null}
                <div className="flex justify-end gap-3">
                  <Button type="button" variant="secondary" onClick={() => setShowCreate(false)}>Cancel</Button>
                  <Button type="submit" disabled={isPending}>{isPending ? "Creating..." : "Create"}</Button>
                </div>
              </form>
            </Card>
          ) : null}
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[320px_1fr]">
        {/* Left list */}
        <aside>
          <h2 className="text-sm font-semibold text-slate-700">Latest Articles</h2>

          {isLoading ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="rounded-xl border bg-white p-4">
                  <div className="h-3 w-20 bg-slate-200 rounded" />
                  <div className="mt-3 h-4 w-3/4 bg-slate-200 rounded" />
                  <div className="mt-2 h-3 w-full bg-slate-200 rounded" />
                  <div className="mt-2 h-3 w-2/3 bg-slate-200 rounded" />
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="mt-4 rounded-xl border bg-white p-4 text-sm text-red-600">
              {(error as Error)?.message || "Failed to load blogs"}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {blogs.map((b) => {
                const selected = activeBlog?.id === b.id;
                return (
                  <button
                    key={b.id}
                    onClick={() => setActiveId(b.id)}
                    className={`group w-full text-left rounded-xl border border-slate-200 bg-white p-4 transition
                      ${selected ? "border-[#4f46e5] ring-1 ring-[#4f46e5]/30 shadow-sm" : "hover:shadow-md hover:bg-slate-50"}`}
                  >
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className="text-[11px] border-transparent bg-indigo-50 text-indigo-600"
                      >
                        {b.category?.[0] ?? "BLOG"}
                      </Badge>
                      <span className="text-xs text-slate-400">{timeAgo(b.date)}</span>
                    </div>

                    <div className="mt-2 font-semibold leading-snug text-slate-900">{b.title}</div>
                    <div className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {b.description}
                    </div>

                    {selected ? (
                      <div className="mt-3 inline-flex items-center rounded-full bg-slate-100 px-2 py-1 text-[11px] text-slate-700">
                        Featured
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right details */}
        <section>
          {activeBlog ? <BlogDetails blog={activeBlog} /> : null}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-10 bg-[#0b1220] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <div className="h-8 w-8 rounded-lg bg-white" />
              <span>CA MONK</span>
            </div>
            <p className="mt-3 text-sm text-white/70">
              Empowering the next generation of financial leaders with tools, community, and knowledge.
            </p>
            <p className="mt-6 text-xs text-white/50">© 2024 CA Monk. All rights reserved.</p>
          </div>

          <div>
            <div className="text-sm font-semibold">RESOURCES</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>Blog</li>
              <li>Webinars</li>
              <li>Case Studies</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">PLATFORM</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>Job Board</li>
              <li>Practice Tests</li>
              <li>Mentorship</li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold">CONNECT</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>LinkedIn</li>
              <li>Twitter</li>
              <li>Instagram</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-end gap-6 text-xs text-white/60">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
