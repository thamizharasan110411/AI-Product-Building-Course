import { useEffect, useMemo, useState } from "react";
import "./App.css";

const apiUrl = "http://localhost:3000/api/listings";

const initialForm = {
  title: "",
  location: "",
  price: "",
  bedrooms: "",
  description: "",
  is_available: true,
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [listings, setListings] = useState([]);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("info");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const stats = useMemo(() => {
    
    
    const availableCount = listings.filter((listing) => listing.is_available).length;

    return {
      total: listings.length,
      available: availableCount,
      unavailable: listings.length - availableCount,
    };
  }, [listings]);

  const showStatus = (message, type = "info") => {
    setStatus(message);
    setStatusType(type);
  };

  const loadListings = async () => {
    setIsLoading(true);

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (!response.ok) {
        showStatus(data.error || "Could not load listings.", "error");
        return;
      }

      setListings(data);
    } catch (error) {
      showStatus("Could not load listings. Check that the backend is running.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadListings();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!form.title.trim() || !form.location.trim()) {
      return "Title and location are required.";
    }

    if (Number(form.price) <= 0) {
      return "Price must be more than 0.";
    }

    if (Number(form.bedrooms) < 0) {
      return "Bedrooms cannot be negative.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validateForm();

    if (validationError) {
      showStatus(validationError, "error");
      return;
    }

    setIsSaving(true);
    setStatus("");

    const requestUrl = editingId ? `${apiUrl}/${editingId}` : apiUrl;
    const requestMethod = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(requestUrl, {
        method: requestMethod,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          title: form.title.trim(),
          location: form.location.trim(),
          description: form.description.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        showStatus(data.error || "Could not save listing.", "error");
        return;
      }

      showStatus(`${editingId ? "Updated" : "Created"} listing: ${data.title}`, "success");
      setForm(initialForm);
      setEditingId(null);
      await loadListings();
    } catch (error) {
      showStatus("Could not reach the backend server.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (listing) => {
    setEditingId(listing.id);
    setForm({
      title: listing.title,
      location: listing.location,
      price: String(listing.price),
      bedrooms: String(listing.bedrooms),
      description: listing.description || "",
      is_available: listing.is_available,
    });
    showStatus(`Editing listing ID ${listing.id}`, "info");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(initialForm);
    setStatus("");
  };

  const handleDelete = async (listing) => {
    const shouldDelete = window.confirm(`Delete "${listing.title}"?`);

    if (!shouldDelete) {
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/${listing.id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        showStatus(data.error || "Could not delete listing.", "error");
        return;
      }

      showStatus(`Deleted listing: ${listing.title}`, "success");
      if (editingId === listing.id) {
        setEditingId(null);
        setForm(initialForm);
      }
      await loadListings();
    } catch (error) {
      showStatus("Could not reach the backend server.", "error");
    }
  };

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="eyebrow">Day 30</p>
          <h1>Listing Manager Admin</h1>
          <p className="header-copy">Manage PostgreSQL listing records from one CRUD screen.</p>
        </div>
        <button className="secondary-button" type="button" onClick={loadListings}>
          Refresh
        </button>
      </header>

      <section className="stats-grid" aria-label="Listing summary">
        <div className="stat-card">
          <span>Total</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-card">
          <span>Available</span>
          <strong>{stats.available}</strong>
        </div>
        <div className="stat-card">
          <span>Unavailable</span>
          <strong>{stats.unavailable}</strong>
        </div>
      </section>

      <section className="workspace">
        <form className="panel listing-form" onSubmit={handleSubmit}>
          <div className="panel-title-row">
            <div>
              <h2>{editingId ? "Edit Listing" : "Create Listing"}</h2>
              <p>{editingId ? `Updating record ID ${editingId}` : "Add a new database row."}</p>
            </div>
          </div>

          <div className="form-grid">
            <label>
              Title
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Sunny 2BHK Near Metro"
                required
              />
            </label>

            <label>
              Location
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Anna Nagar"
                required
              />
            </label>

            <label>
              Price
              <input
                name="price"
                type="number"
                min="1"
                value={form.price}
                onChange={handleChange}
                placeholder="22000"
                required
              />
            </label>

            <label>
              Bedrooms
              <input
                name="bedrooms"
                type="number"
                min="0"
                value={form.bedrooms}
                onChange={handleChange}
                placeholder="2"
                required
              />
            </label>
          </div>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Short note about the listing"
              rows="3"
            />
          </label>

          <div className="form-actions">
            <label className="checkbox-row">
              <input
                name="is_available"
                type="checkbox"
                checked={form.is_available}
                onChange={handleChange}
              />
              Available
            </label>

            <div className="button-group">
              {editingId && (
                <button className="secondary-button" type="button" onClick={handleCancelEdit}>
                  Cancel
                </button>
              )}
              <button type="submit" disabled={isSaving}>
                {isSaving ? "Saving..." : editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>

          {status && <p className={`status-message ${statusType}`}>{status}</p>}
        </form>

        <section className="panel table-section">
          <div className="panel-title-row">
            <div>
              <h2>Database Records</h2>
              <p>Rows loaded from the `listings` table.</p>
            </div>
          </div>

          {isLoading ? (
            <p className="empty-state">Loading listings...</p>
          ) : listings.length === 0 ? (
            <p className="empty-state">No listings yet. Create the first record from the form.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Price</th>
                    <th>Bedrooms</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map((listing) => (
                    <tr key={listing.id}>
                      <td>{listing.id}</td>
                      <td>{listing.title}</td>
                      <td>{listing.location}</td>
                      <td>{listing.price}</td>
                      <td>{listing.bedrooms}</td>
                      <td>
                        <span className={listing.is_available ? "badge success" : "badge muted"}>
                          {listing.is_available ? "Available" : "Unavailable"}
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <button type="button" onClick={() => handleEdit(listing)}>
                            Edit
                          </button>
                          <button
                            className="danger-button"
                            type="button"
                            onClick={() => handleDelete(listing)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
