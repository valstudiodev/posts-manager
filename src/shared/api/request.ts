
export async function requestApi<T>(
  url: string): Promise<T> {

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP Error, status ${response.status}`);

  }

  const data = await response.json()

  return data
}

