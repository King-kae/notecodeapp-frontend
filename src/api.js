const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function createSnippet({ code, language, theme }) {
  const res = await fetch(`${API_URL}/api/snippets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, language, theme }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Failed to save snippet");
  }

  return res.json();
}

export async function fetchSnippet(id) {
  const res = await fetch(`${API_URL}/api/snippets/${encodeURIComponent(id)}`);

  if (res.status === 404) {
    throw new Error("Snippet not found");
  }
  if (!res.ok) {
    throw new Error("Failed to load snippet");
  }

  return res.json();
}
