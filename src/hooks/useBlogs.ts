import { useQuery } from "@tanstack/react-query";
import { blogsApi } from "@/api/blogs";

export function useBlogs() {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: blogsApi.getAll,
  });
}
