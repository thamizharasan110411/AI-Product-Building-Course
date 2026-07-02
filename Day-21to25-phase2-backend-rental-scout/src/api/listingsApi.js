const BASE_URL = "http://localhost:8080/api";
const LISTINGS_URL = `${BASE_URL}/listings`;

export async function getListings() {
  const response = await fetch(LISTINGS_URL);

  if (!response.ok) {
    throw new Error("Could not load listings");
  }

  return response.json();
}

export async function getListingById(id) {
  const response = await fetch(`${LISTINGS_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Listing not found");
  }

  return response.json();
}

export async function createInquiry(inquiryData) {
  const response = await fetch(`${BASE_URL}/inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(inquiryData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Could not send inquiry");
  }

  return response.json();
}
