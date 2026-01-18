import type { Blog } from "../types/blog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function BlogDetails({ blog }: { blog: Blog }) {
  return (
    <div className="rounded-2xl border bg-white shadow-sm overflow-hidden">
      <div className="aspect-[16/9] bg-slate-100">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <Badge variant="secondary" className="px-2 py-0.5 text-[11px]">
            {blog.category?.[0] ?? "BLOG"}
          </Badge>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <h2 className="mt-3 text-3xl font-bold">{blog.title}</h2>

        <Button size="sm" className="mt-4 bg-[#4f46e5] hover:bg-[#4338ca]">
          Share Article
        </Button>

        <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border bg-slate-50 p-3 text-center">
          <div>
            <div className="text-[10px] text-slate-500">CATEGORY</div>
            <div className="text-sm font-semibold">{blog.category?.join(" & ")}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500">READ TIME</div>
            <div className="text-sm font-semibold">5 Mins</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-500">DATE</div>
            <div className="text-sm font-semibold">
              {new Date(blog.date).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="mt-6 text-slate-700 leading-7 whitespace-pre-wrap">
          {blog.content}
        </div>

        <div className="mt-8 flex items-center justify-between border-t pt-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-slate-200" />
            <div>
              <div className="text-sm font-semibold">Written by Arjun Mehta</div>
              <div className="text-xs text-slate-500">Senior Financial Analyst</div>
            </div>
          </div>

          <div className="flex gap-3 text-slate-400">
            <span>👍</span>
            <span>💬</span>
          </div>
        </div>
      </div>
    </div>
  );
}
