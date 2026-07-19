const BASE_URL = "https://x8ki-letl-twmt.n7.xano.io/api:sentinel-guardian-v1";

export async function login(email: string) {
  console.log("Sending request...");

  const response = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      fingerprint: null,
    }),
  });

  console.log("Status:", response.status);

  const data = await response.json();

  console.log("Response:", data);

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}