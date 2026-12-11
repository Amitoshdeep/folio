import { updateLike } from "@/lib/likes";

export function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  return updateLike(request, params, "gallery");
}
