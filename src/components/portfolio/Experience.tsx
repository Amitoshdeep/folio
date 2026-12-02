import Image from "next/image";
import { ArrowUpRight, Building2 } from "lucide-react";
import { experiences } from "@/utils/data";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function Experience() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-muted/70 font-mono text-lg">
        EXPERIENCE
      </h2>

      <div className="flex flex-col gap-5">
        {experiences.map((experience) => (
          <div key={experience.id} className="flex items-center gap-3">
            {experience.logo ? (
              <Image
                src={experience.logo}
                alt={`${experience.company} logo`}
                width={40}
                height={40}
                className="size-10 shrink-0 rounded-md border border-border object-contain p-1"
              />
            ) : (
              <div className="size-10 shrink-0 flex items-center justify-center rounded-md border border-border">
                <Building2 size={20} className="text-muted" />
              </div>
            )}

            <div className="flex flex-1 min-w-0 flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <div className="flex flex-col gap-0.5">
                <a
                  href={experience.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-medium"
                >
                  {experience.company}
                  <ArrowUpRight
                    size={14}
                    className="text-muted/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <p className="text-sm text-muted">
                  {experience.role} · {experience.employmentType}
                </p>
              </div>

              <span className="font-mono text-xs text-muted/70 shrink-0">
                {formatDate(experience.startDate)}
                {" — "}
                {experience.endDate
                  ? formatDate(experience.endDate)
                  : "Present"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}