import { useMutation, useQueryClient } from "@tanstack/react-query";
import { blogsApi, type CreateBlogInput } from "@/api/blogs";

export function useCreateBlog() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateBlogInput) => blogsApi.createWithAutoId(payload),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
}
