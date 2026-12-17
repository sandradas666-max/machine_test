
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const urlsPerPage = 2;

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  const storageKey = currentUser
    ? `urls_${currentUser.email}`
    : null;

  const [shortUrls, setShortUrls] = useState(() => {
    if (!storageKey) return [];

    return JSON.parse(
      localStorage.getItem(storageKey) || "[]"
    );
  });

  // Logout
  function handleLogout() {
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  // Shorten URL
  function handleShorten(e) {
    e.preventDefault();

    if (!currentUser) {
      alert("Please login first!");
      return;
    }

    if (shortUrls.length >= 5) {
      alert("You can create only 5 URLs!");
      return;
    }

    const shortCode = Math.random()
      .toString(36)
      .substring(2, 8);

    const newUrl = {
      title: title,
      originalUrl: url,
      shortCode: shortCode,
      createdAt: new Date().toLocaleString()
    };

    const updatedUrls = [...shortUrls, newUrl];

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedUrls)
    );

    setShortUrls(updatedUrls);
    setTitle("");
    setUrl("");
    setCurrentPage(1);

    alert("URL shortened successfully!");
  }

  // Edit URL
  function handleEdit(item) {
    setTitle(item.title);
    setUrl(item.originalUrl);
    setEditId(item.shortCode);
  }

  // Update URL
  function handleUpdate(e) {
    e.preventDefault();

    const updatedUrls = shortUrls.map((item) => {
      if (item.shortCode === editId) {
        return {
          ...item,
          title: title,
          originalUrl: url
        };
      }

      return item;
    });

    localStorage.setItem(
      storageKey,
      JSON.stringify(updatedUrls)
    );

    setShortUrls(updatedUrls);
    setTitle("");
    setUrl("");
    setEditId(null);

    alert("URL updated successfully!");
  }

  // Cancel editing
  function handleCancel() {
    setTitle("");
    setUrl("");
    setEditId(null);
  }

  // Delete URL
  function handleDelete(shortCode) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this URL?"
    );

    if (confirmDelete) {
      const updatedUrls = shortUrls.filter(
        (item) => item.shortCode !== shortCode
      );

      localStorage.setItem(
        storageKey,
        JSON.stringify(updatedUrls)
      );

      setShortUrls(updatedUrls);

      const newTotalPages = Math.ceil(
        updatedUrls.filter((item) =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.originalUrl.toLowerCase().includes(searchTerm.toLowerCase())
        ).length / urlsPerPage
      );

      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages);
      } else if (newTotalPages === 0) {
        setCurrentPage(1);
      }

      alert("URL deleted successfully!");
    }
  }

  // Search
  const filteredUrls = shortUrls.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.originalUrl.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const indexOfLastUrl = currentPage * urlsPerPage;
  const indexOfFirstUrl = indexOfLastUrl - urlsPerPage;

  const currentUrls = filteredUrls.slice(
    indexOfFirstUrl,
    indexOfLastUrl
  );

  const totalPages = Math.ceil(
    filteredUrls.length / urlsPerPage
  );

  return (
    <div className="home-container">

      {/* Navbar */}
      <nav className="navbar">
        <h2>URL Shortener</h2>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      {/* Welcome Section */}
      <div className="welcome-section">
        <h1>Welcome, {currentUser?.name || "User"}!</h1>
        <p>Shorten your long URLs easily and manage them here.</p>
      </div>

      {/* URL Form */}
      <div className="url-form-card">
        <h2>{editId ? "Update Your URL" : "Create Short URL"}</h2>
        <p className="form-subtitle">
          Enter your title and original URL below.
        </p>

        <form onSubmit={editId ? handleUpdate : handleShorten}>
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Original URL</label>
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />

          <div className="form-buttons">
            <button type="submit" className="shorten-btn">
              {editId ? "Update URL" : "Shorten URL"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <p className="url-limit">
          You can create up to 5 URLs. ({shortUrls.length}/5 used)
        </p>
      </div>

      {/* URL List */}
      <div className="url-list-section">
        <div className="list-heading">
          <h2>Your Shortened URLs</h2>
          <span>{filteredUrls.length} URLs</span>
        </div>

        {/* Search */}
        <input
          className="search-input"
          type="text"
          placeholder="Search by Title or URL..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
        />

        {/* Display URLs */}
        {currentUrls.length > 0 ? (
          currentUrls.map((item) => (
            <div className="url-card" key={item.shortCode}>
              <h3>{item.title}</h3>

              <div className="url-detail">
                <strong>Short URL</strong>
                <a
                  href={`/${item.shortCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {window.location.origin}/{item.shortCode}
                </a>
              </div>

              <div className="url-detail">
                <strong>Added Time</strong>
                <span>{item.createdAt || "Not available"}</span>
              </div>

              <div className="url-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.shortCode)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-urls">No URLs found.</p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={currentPage === index + 1 ? "active-page" : ""}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

export default Home;
