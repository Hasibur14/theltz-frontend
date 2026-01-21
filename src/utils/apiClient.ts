interface ApiClientOptions extends RequestInit {
  revalidate?: number;
}

export async function apiClient(endpoint: string, options: ApiClientOptions = {}) {
  const { revalidate = 60, headers, ...rest } = options;
  const baseURL = process.env.NEXT_PUBLIC_API_URL;

  const res = await fetch(`${baseURL}${endpoint}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(headers || {}),
    },
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`API Error (${res.status}): ${await res.text()}`);
  }

  return res.json();
}
