
export default function buildPageUrl(
  page: number,
  search: string,
  status: string
) {
  const params = new URLSearchParams();

  if (search) params.set("search", search);
  if (status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();

  return query ? `/admin/blogs?${query}` : "/admin/blogs";
}