import { getGithubContributions } from "@/lib/github";
import type { ContributionLevel } from "@/types/github";

const contributionColors: Record<ContributionLevel, string> = {
  NONE: "bg-neutral-200/60",
  FIRST_QUARTILE: "bg-neutral-300",
  SECOND_QUARTILE: "bg-neutral-400",
  THIRD_QUARTILE: "bg-neutral-600",
  FOURTH_QUARTILE: "bg-neutral-800"
};

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  timeZone: "UTC"
});

async function Contributions() {
  const contributions = await getGithubContributions();

  return (
    <section className="flex flex-col gap-3 min-w-0">

      <h2 className="text-muted/70 font-mono text-lg">
        ACTIVITY
      </h2>

      <p className="text-muted text-base sm:text-xl">
        GitHub contributions over the last year.
      </p>

      {contributions ? (
        <>
          <div className="overflow-x-auto activity-scrollbar pb-2">
            <div className="flex gap-0.75 min-w-162.5">

              {contributions.weeks.map((week, index) => {
                const firstDay = week.contributionDays[0];

                if (!firstDay) return null;

                const currentMonth = firstDay.date.slice(0, 7);

                const previousMonth =
                  contributions.weeks[index - 1]
                    ?.contributionDays[0]?.date.slice(0, 7);

                const showMonth =
                  index > 0 && currentMonth !== previousMonth;

                return (
                  <div
                    key={firstDay.date}
                    className="flex flex-1 min-w-0 flex-col"
                  >
                    {/* Month label */}
                    <div className="relative h-6">
                      {showMonth && (
                        <span className="absolute whitespace-nowrap text-[10px] font-mono text-muted/90">
                          {monthFormatter.format(
                            new Date(firstDay.date)
                          )}
                        </span>
                      )}
                    </div>

                    {/* Contribution squares */}
                    <div className="grid grid-rows-7 gap-0.75">
                      {week.contributionDays.map((day) => (
                        <div
                          key={day.date}
                          title={`${day.contributionCount} contributions on ${day.date}`}
                          style={{
                            gridRowStart: day.weekday + 1
                          }}
                          className={`
                            w-full aspect-square rounded-xs
                            ${contributionColors[day.contributionLevel]}
                            hover:ring-1 hover:ring-muted
                            transition-shadow
                          `}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-1.5 font-mono text-sm text-muted/70">
            <span>less</span>

            {Object.entries(contributionColors).map(
              ([level, color]) => (
                <div
                  key={level}
                  className={`size-3 rounded-xs ${color}`}
                />
              )
            )}

            <span>more</span>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted/70">
          Contribution data unavailable.
        </p>
      )}
    </section>
  );
}

export default Contributions;
