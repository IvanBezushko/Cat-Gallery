const API_URL = 'https://api.thecatapi.com/v1/images/search?limit=6';

export async function fetchCatImages() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Failed to fetch cat images');
  const data = await response.json();

  return data.slice(0, 6);
}
