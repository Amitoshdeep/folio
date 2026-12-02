import { GithubContributions, GithubStats } from "@/types/global";

const CONTRIBUTIONS_QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
    }
  }
`;

export async function getGithubStats(): Promise<GithubStats>{
  try{

    const data = await fetch("https://api.github.com/users/Amitoshdeep",
      {
        next: {
          revalidate: 3600
        }
      }
    )

    if (!data.ok) {
      throw new Error("Failed to fetch GitHub statistics");
    }

    const res = await data.json();
    
    return {
      followers: res.followers ?? null,
      repos: res.public_repos ?? null
    };


  }catch(e){
    console.log(e)

    return {
      followers: null,
      repos: null
    }
  }
}

export async function getGithubContributions():
  Promise<GithubContributions | null> {
  try {
    // 1. Read environment variables

    // 2. Validate environment variables

    // 3. Send GraphQL request

    // 4. Check HTTP response

    // 5. Parse JSON

    // 6. Check GraphQL errors

    // 7. Return contribution calendar

    return null;

  } catch (e) {
    console.error("Failed to fetch GitHub contributions");
    return null;
  }
}