import { cookies } from "next/headers";

export async function createSession(token) {
  const cookieStore = await cookies();

  cookieStore.set("auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

export async function getToken() {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get("auth_token")?.value;
    return token;
  } catch (err) {
    console.error("Failed to decrypt token:", err);
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.set("auth_token", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });
}
