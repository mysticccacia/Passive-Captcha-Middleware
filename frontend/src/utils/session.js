export async function createSession() {
const res = await fetch('http://localhost:3000/api/passive/session');
const data = await res.json();
return data.sessionId;
}