export type ContactPayload = {
  name?: string;
  email: string;
  phone?: string;
  message?: string;
};

export type ContactResponse = {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
  updated_at: string;
};

const API_BASE = "https://vernanbackend.ezlab.in";
const CONTACT_ENDPOINT = `${API_BASE}/api/contact-us/`;

export async function submitContact(
  payload: ContactPayload
): Promise<ContactResponse> {
  const res = await fetch(CONTACT_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Request failed with status ${res.status}`);
  }

  return res.json();
}
