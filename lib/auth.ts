export function getToken() {
  try { return localStorage.getItem("token") || ""; } catch { return ""; }
}
export function setToken(value: string) {
  try { localStorage.setItem("token", value); } catch {}
}
export function authHeaders(): Record<string, string> {
  return { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` };
}
