import express from "express";
import cors from "cors";

const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

const listings = [
  {
    id: 1,
    title: "Sunny Studio Near Metro",
    location: "Chennai",
    price: 18000,
    bedrooms: 1,
    type: "Studio",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    amenities: ["WiFi", "AC", "Parking"],
    description:
      "A compact studio close to transport, cafes, and everyday stores.",
  },
  {
    id: 2,
    title: "Quiet 2BHK With Balcony",
    location: "Bengaluru",
    price: 32000,
    bedrooms: 2,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    amenities: ["Balcony", "Gym", "Security"],
    description:
      "A calm apartment with bright rooms and a work-from-home corner.",
  },
  {
    id: 3,
    title: "Family Home Near Park",
    location: "Hyderabad",
    price: 42000,
    bedrooms: 3,
    type: "House",
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    amenities: ["Garden", "Parking", "Pet Friendly"],
    description:
      "A spacious home with easy access to schools, parks, and groceries.",
  },
  {
    id: 4,
    title: "Modern Loft In City Center",
    location: "Pune",
    price: 28000,
    bedrooms: 1,
    type: "Loft",
    image:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
    amenities: ["WiFi", "Lift", "Furnished"],
    description:
      "An open-plan loft for someone who wants city access and simple living.",
  },
  {
    id: 5,
    title: "Shared Flat For Students",
    location: "Coimbatore",
    price: 12000,
    bedrooms: 1,
    type: "Shared",
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    amenities: ["WiFi", "Laundry", "Furnished"],
    description: "A budget-friendly shared flat near colleges and bus routes.",
  },
  {
    id: 6,
    title: "Quiet 4BHK With Balcony",
    location: "Kolkata",
    price: 320000,
    bedrooms: 4,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    amenities: ["Balcony", "Gym", "Security"],
    description:
      "A calm apartment with bright rooms and a work-from-home corner.",
  },
  {
    id: 7,
    title: "Shared Flat For IT Workers",
    location: "Delhi",
    price: 25000,
    bedrooms: 2,
    type: "Apartment",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    amenities: ["Balcony", "Gym", "Security"],
    description:
      "A calm apartment with bright rooms and a work-from-home corner.",
  },
];

const inquiries = [];

function findListingById(id) {
  return listings.find((item) => item.id === Number(id));
}

function isBlank(value) {
  return !value || !value.trim();
}

function validateInquiry({ listingId, name, email, phone, message }) {
  if (!findListingById(listingId)) {
    return "Listing not found";
  }

  if (isBlank(name) || isBlank(email) || isBlank(phone) || isBlank(message)) {
    return "Name, email, phone, and message are required";
  }

  return "";
}

function createInquiry({ listingId, name, email, phone, moveInDate, message }) {
  const inquiry = {
    id: inquiries.length + 1,
    listingId: Number(listingId),
    name,
    email,
    phone,
    moveInDate,
    message,
  };

  inquiries.push(inquiry);
  return inquiry;
}

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Rental Scout API is running",
  });
});

app.get("/api/listings", (req, res) => {
  res.json(listings);
});

app.get("/api/listings/:id", (req, res) => {
  const listing = findListingById(req.params.id);

  if (!listing) {
    return res.status(404).json({
      error: "Listing not found",
    });
  }

  res.json(listing);
});

app.post("/api/inquiries", (req, res) => {
  const error = validateInquiry(req.body);

  if (error) {
    const statusCode = error === "Listing not found" ? 404 : 400;
    return res.status(statusCode).json({
      error,
    });
  }

  const inquiry = createInquiry(req.body);

  res.status(201).json({
    message: "Inquiry received",
    inquiry,
  });
});

app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

const server = app.listen(PORT, () => {
  console.log(`Rental Scout API running at http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("Server error:", error.message);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught error:", error.message);
});

process.on("unhandledRejection", (error) => {
  console.error("Unhandled promise error:", error);
});
