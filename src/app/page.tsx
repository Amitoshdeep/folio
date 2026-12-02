import Contributions from "@/components/portfolio/Contributions"
import Footer from "@/components/portfolio/Footer"
// import Experience from "@/components/portfolio/Experience"
import Introduction from "@/components/portfolio/Introduction"
import LatestVideos from "@/components/portfolio/LatestVideos"
import Projects from "@/components/portfolio/Projects"


function Page() {
  return (
    <main
    className="
    mx-auto max-w-3xl w-full
    px-6 py-12
    bg-background text-foreground
    flex flex-col gap-14
    ">
      <Introduction />
      <Contributions />      
      {/* <Experience /> */}
      <Projects />
      <LatestVideos />
      <Footer />
    </main>
  )
}

export default Page