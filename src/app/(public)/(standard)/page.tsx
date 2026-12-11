import Contributions from "@/components/portfolio/home/Contributions"
import Introduction from "@/components/portfolio/home/Introduction"
import LatestBlogs from "@/components/portfolio/home/LatestBlogs"
import LatestVideos from "@/components/portfolio/home/LatestVideos"
import Projects from "@/components/portfolio/home/Projects"
import LatestGallery from "@/components/portfolio/home/LatestGallery";
import GalleryCarouselSkeleton from "@/components/portfolio/gallery/GalleryCarouselSkeleton";
import { Suspense } from "react";

function Page() {
  return (
    <main
    className="
    mx-auto max-w-3xl w-full
    py-12
    bg-background text-foreground
    flex flex-col gap-14
    ">
      <Introduction />
      <Contributions />
      <Projects />
      <LatestVideos />
      <LatestBlogs />
      <Suspense fallback={<GalleryCarouselSkeleton />}>
        <LatestGallery />
      </Suspense>
    </main>
  )
}

export default Page