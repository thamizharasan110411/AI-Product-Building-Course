import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import pg from "pg";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

const getErrorResponse = (message, error) => ({
  error: message,
  detail: error.message,
});

const getListingId = (id) => {
  const listingId = Number(id);
  return Number.isInteger(listingId) ? listingId : null;
};

const validateListingInput = (body) => {
  const { title, location, price, bedrooms, description, is_available } = body;
  const priceNumber = Number(price);
  const bedroomsNumber = Number(bedrooms);

  if (!title || !location || !Number.isInteger(priceNumber) || !Number.isInteger(bedroomsNumber)) {
    return {
      error: "Title, location, price, and bedrooms are required",
    };
  }
  return {
    listing: {
      title,
      location,
      price: priceNumber,
      bedrooms: bedroomsNumber,
      description: description || "",
      is_available: is_available ?? true,
    },
  };
};
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/db-check", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW() AS current_time");
    res.json({ status: "database connected", currentTime: result.rows[0].current_time });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.status(500).json(getErrorResponse("Database connection failed", error));
  }
});
app.get("/api/listings", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, title, location, price, bedrooms, description, is_available, created_at FROM listings ORDER BY id"
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Database read failed:", error.message);
    res.status(500).json(getErrorResponse("Could not read listings from database", error));
  }
});

app.post("/api/listings", async (req, res) => {
  const validation = validateListingInput(req.body);

  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }
  const { title, location, price, bedrooms, description, is_available } = validation.listing;
  try {
    const result = await pool.query(
      `INSERT INTO listings
        (title, location, price, bedrooms, description, is_available)
       VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, title, location, price, bedrooms, description, is_available, created_at`,
      [title, location, price, bedrooms, description, is_available]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Database create failed:", error.message);
    res.status(500).json(getErrorResponse("Could not create listing", error));
  }
});
app.put("/api/listings/:id", async (req, res) => {
  const listingId = getListingId(req.params.id);
  const validation = validateListingInput(req.body);
  if (!listingId) {
    return res.status(400).json({ error: "Listing ID must be a number" });
  }

  if (validation.error) {
    return res.status(400).json({ error: validation.error });
  }

  const { title, location, price, bedrooms, description, is_available } = validation.listing;

  try {
    const result = await pool.query(
      `UPDATE listings
       SET title = $1,
           location = $2,
           price = $3,
           bedrooms = $4,
           description = $5,
           is_available = $6
       WHERE id = $7
       RETURNING id, title, location, price, bedrooms, description, is_available, created_at`,
      [title, location, price, bedrooms, description, is_available, listingId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Database update failed:", error.message);
    res.status(500).json(getErrorResponse("Could not update listing", error));
  }
});

app.delete("/api/listings/:id", async (req, res) => {
  const listingId = getListingId(req.params.id);

  if (!listingId) {
    return res.status(400).json({ error: "Listing ID must be a number" });
  }

  try {
    const result = await pool.query(
      "DELETE FROM listings WHERE id = $1 RETURNING id, title",
      [listingId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json({ message: "Listing deleted", listing: result.rows[0] });
  } catch (error) {
    console.error("Database delete failed:", error.message);
    res.status(500).json(getErrorResponse("Could not delete listing", error));
  }
});

app.get("/api/listings/:id", async (req, res) => {
  const listingId = getListingId(req.params.id);

  if (!listingId) {
    return res.status(400).json({ error: "Listing ID must be a number" });
  }

  try {
    const result = await pool.query(
      "SELECT id, title, location, price, bedrooms, description, is_available, created_at FROM listings WHERE id = $1",
      [listingId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Listing not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Database read failed:", error.message);
    res.status(500).json(getErrorResponse("Could not read listing from database", error));
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
