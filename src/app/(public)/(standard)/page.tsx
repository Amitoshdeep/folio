import Contributions from "@/components/portfolio/Contributions"
import Introduction from "@/components/portfolio/Introduction"
import LatestBlogs from "@/components/portfolio/LatestBlogs"
import LatestVideos from "@/components/portfolio/LatestVideos"
import Projects from "@/components/portfolio/Projects"
import LatestGallery from "@/components/portfolio/LatestGallery";
import GalleryCarouselSkeleton from "@/components/portfolio/GalleryCarouselSkeleton";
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