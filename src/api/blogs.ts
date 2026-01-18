import { http } from "./http";
import type { Blog } from "../types/blog";

export type CreateBlogInput = Omit<Blog, "id">;

export const blogsApi = {
  getAll: () => http<Blog[]>("/blogs"),
  getById: (id: string) => http<Blog>(`/blogs/${id}`),

  createWithAutoId: async (payload: CreateBlogInput) => {
    const blogs = await blogsApi.getAll();
    const maxId = Math.max(0, ...blogs.map((b) => Number(b.id) || 0));
    const newBlog: Blog = { id: String(maxId + 1), ...payload };
    return http<Blog>("/blogs", { method: "POST", body: JSON.stringify(newBlog) });
  },
};
