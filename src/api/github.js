const BASE_URL = "https://api.github.com"

export async function fetchUser(endpoint) {
    const response = await fetch(`${BASE_URL}${endpoint}`)
   if(!response.ok){
    throw new Error("Something went wrong")
   } 
  const result = await response.json();
  
  return result
}