import { GithubStats } from "@/types/global";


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