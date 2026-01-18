import type { Blog } from "../types/blog";
import { Button } from "@/components/ui/button";
import { Share2 } from "lucide-react";
import React from "react";

// function formatContent ... (kept same logic, just styled differently if needed, but the logic is fine)
// We need to rewrite the component return.

function formatContent(content: string) {
  const paragraphs = content.split('\n\n');
  const formatted: React.ReactNode[] = [];

  paragraphs.forEach((para, idx) => {
    const trimmed = para.trim();
    if (!trimmed) return;

    // Check if it's a heading (short line ending with :)
    const isHeading = trimmed.endsWith(':') && trimmed.length < 100 && !trimmed.match(/^[a-z]/);

    // Check if paragraph contains a quote (text in double quotes)
    const quoteMatch = trimmed.match(/"([^"]{20,})"/);

    if (quoteMatch) {
      // Extract and display quote in a styled box
      const quoteText = quoteMatch[1];
      const beforeQuote = trimmed.substring(0, quoteMatch.index).trim();
      const afterQuote = trimmed.substring((quoteMatch.index || 0) + quoteMatch[0].length).trim();

      if (beforeQuote) {
        formatted.push(
          <p key={`before-${idx}`} className="mb-6 text-slate-600 leading-8 text-[17px]">
            {beforeQuote}
          </p>
        );
      }

      formatted.push(
        <div key={`quote-${idx}`} className="my-10 rounded-lg bg-[#f8fafc] border-l-4 border-indigo-500 p-8">
          <p className="text-lg font-medium italic text-slate-800 leading-relaxed">
            "{quoteText}"
          </p>
        </div>
      );

      if (afterQuote) {
        formatted.push(
          <p key={`after-${idx}`} className="mb-6 text-slate-600 leading-8 text-[17px]">
            {afterQuote}
          </p>
        );
      }
      return;
    }

    if (isHeading) {
      // Section heading
      const headingText = trimmed.replace(':', '');
      formatted.push(
        <h3 key={idx} className="mt-10 mb-5 text-2xl font-bold text-slate-900 tracking-tight first:mt-0">
          {headingText}
        </h3>
      );
    } else {
      // Regular paragraph
      // Basic bullet point detection
      if (trimmed.startsWith('- ')) {
        const items = trimmed.split('\n').filter(i => i.trim().startsWith('-'));
        formatted.push(
          <ul key={idx} className="list-disc pl-6 mb-6 space-y-2 text-slate-600 leading-8 text-[17px]">
            {items.map((item, i) => <li key={i}>{item.replace('- ', '')}</li>)}
          </ul>
        );
      } else {
        formatted.push(
          <p key={idx} className="mb-6 text-slate-600 leading-8 text-[17px]">
            {trimmed}
          </p>
        );
      }
    }
  });

  return formatted;
}

export default function BlogDetails({ blog }: { blog: Blog }) {
  const formattedContent = formatContent(blog.content);

  return (
    <article className="bg-white">
      {/* Header Info */}
      <div className="flex items-center gap-2 mb-6 text-xs font-bold tracking-widest uppercase text-[#4f46e5]">
        <span>{blog.category?.[0] ?? "BLOG"}</span>
        <span className="text-slate-300">•</span>
        <span className="text-slate-500 font-medium tracking-normal">5 min read</span>
      </div>

      <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.15]">
        {blog.title}
      </h1>

      <div className="mb-10">
        <Button className="bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-lg px-6 h-10 font-semibold shadow-sm transition-all">
          <Share2 className="w-4 h-4 mr-2" />
          Share Article
        </Button>
      </div>

      {/* Stats Box */}
      <div className="bg-[#f8fafc] rounded-2xl p-6 grid grid-cols-3 gap-4 border border-slate-100 mb-10">
        <div className="text-center border-r border-slate-200 last:border-0">
          <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Category</div>
          <div className="font-semibold text-slate-900">{blog.category?.[0] ?? "Fintech"}</div>
        </div>
        <div className="text-center border-r border-slate-200 last:border-0">
          <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Read Time</div>
          <div className="font-semibold text-slate-900">5 Mins</div>
        </div>
        <div className="text-center border-r border-slate-200 last:border-0">
          <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1">Date</div>
          <div className="font-semibold text-slate-900">
            {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Banner Image */}
      <div className="rounded-2xl overflow-hidden mb-12 shadow-sm border border-slate-100">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-auto object-cover max-h-[500px]"
        />
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-a:text-[#4f46e5] mb-16">
        {formattedContent}
      </div>

      {/* Author/Footer Section of Article */}
      <div className="bg-[#f8fafc] rounded-2xl p-8 flex items-center justify-between border border-slate-100">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun" alt="Author" />
          </div>
          <div>
            <div className="font-bold text-slate-900">Written by Arjun Mehta</div>
            <div className="text-sm text-slate-500">Senior Financial Analyst</div>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="h-8 w-8 flex items-center justify-center text-slate-400 hover:text-[#4f46e5] transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" /></svg>
          </button>
          <button className="h-8 w-8 flex items-center justify-center text-slate-400 hover:text-[#4f46e5] transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
          </button>
        </div>
      </div>
    </article>
  );
}
