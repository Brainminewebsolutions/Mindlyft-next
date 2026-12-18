export interface StudentRegistration {
  name: string;
  email: string;
  password: string;
  phone?: string;
  courseInterest?: string;
}

export interface StudentLoginResponse {
  role?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getErrorMessage(body: unknown, fallback: string): string {
  if (!isRecord(body)) return fallback;

  for (const key of ["error", "message", "title"]) {
    if (typeof body[key] === "string" && body[key].trim()) {
      return body[key];
    }
  }
  return fallback;
}

async function postAuth(endpoint: string, payload: unknown): Promise<unknown> {
  const response = await fetch(`/api/auth/${endpoint}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const responseText = await response.text();
  let responseBody: unknown = null;
  if (responseText) {
    try {
      responseBody = JSON.parse(responseText);
    } catch {
      responseBody = { message: responseText };
    }
  }

  if (!response.ok) {
    throw new Error(
      getErrorMessage(responseBody, "We couldn't complete your request. Please try again.")
    );
  }

  return responseBody;
}

export async function signInStudent(
  email: string,
  password: string
): Promise<StudentLoginResponse> {
  const result = await postAuth("login", { email, password });
  if (!isRecord(result)) return {};

  return typeof result.role === "string" ? { role: result.role } : {};
}

export async function registerStudent(
  details: StudentRegistration
): Promise<void> {
  await postAuth("register", details);
}

export async function signOutStudent(): Promise<void> {
  await postAuth("logout", {});
}
