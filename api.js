export async function api(path, method = "GET", payload) {
  const response = await fetch("/api/" + path, {
    method,
    headers: payload ? { "Content-Type": "application/json" } : {},
    body: payload ? JSON.stringify(payload) : undefined
  });
  if (!response.ok) {
    const text = await response.text();
    let reason = text;
    try {
      const problem = JSON.parse(text);
      reason = problem.errors ? Object.values(problem.errors).flat().join(" ") : problem.title;
    } catch { /* A controller may return a plain text message. */ }
    throw new Error(reason && reason.length < 240 ? reason : "Request failed (" + response.status + ").");
  }
  return response.status === 204 ? null : response.json();
}
