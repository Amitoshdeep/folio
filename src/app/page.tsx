import Contributions from "@/components/portfolio/Contributions"
import Experience from "@/components/portfolio/Experience"
import Introduction from "@/components/portfolio/Introduction"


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
      <Experience />

    </main>
  )
}

export default Page