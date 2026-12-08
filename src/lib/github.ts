import type { GithubContributions, GithubStats } from "@/types/github";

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
              contributionLevel
              weekday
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
    const token = process.env.GITHUB_TOKEN;
    const username = process.env.GITHUB_USERNAME;

    if (!token || !username) {
      throw new Error("Missing GitHub environment variables");
    }

    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: {
          username: username
        }
      }),
      next: {
        revalidate: 1800
      },
    });

    if (!res.ok) {
      throw new Error("GraphQL query failed");
    }

    const data = await res.json();

    if (data.errors?.length) {
      throw new Error("GraphQL query failed");
    }

    return data.data?.user?.contributionsCollection
    ?.contributionCalendar ?? null;

  } catch {
    console.error("Failed to fetch GitHub contributions");
    return null;
  }
}