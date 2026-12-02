import { socials } from "@/utils/data"

function Introduction() {
  return (
    <section
      className="
      flex flex-col gap-10
      ">

        <div
        className="
        flex flex-col gap-5
        ">
          <h1
          className="
          font-semibold 
          text-3xl
          ">
            Amitoshdeep Singh
          </h1>

          <p
          className="
          text-muted text-xl
          ">
            Infrastructure & Application Developer
          </p>

          <p
          className="
          text-muted text-xl
          ">
            I build developer tools, web applications and explore the infrastructure that powers them.
          </p>
        </div>

      
        <div
        className="
        flex gap-7.5
        ">
        {
          socials.map( (social) => (
            <a
            key={social.name}
            href={social.href}
            target={social.name === "Mail" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={social.name}
            >
              <social.icon 
              size={22}
              className="text-muted cursor-pointer duration-300 hover:text-foreground"
              />
            </a>
          ) )
        }
        </div>
      </section>
  )
}

export default Introduction