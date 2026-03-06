import { useEffect, useState } from "react";

export default function Books() {

  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [quantity, setQuantity] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // GET BOOKS
  const fetchBooks = async () => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/books`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (res.status === 401) {
        setMessage("Unauthorized. Please login again.");
        return;
      }

      const data = await res.json();

      // backend may return either {data:[...]} or [...]
      if (Array.isArray(data)) {
        setBooks(data);
      } else if (data.data) {
        setBooks(data.data);
      } else {
        setBooks([]);
      }

    } catch (err) {
      setMessage("Failed to load books");
    }

  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // CREATE BOOK (ADMIN)
  const createBook = async () => {

    try {

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/books`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            title,
            author,
            quantity: Number(quantity),
            location
          })
        }
      );

      const data = await res.json();

      setMessage(data.message || "Book created");

      // refresh list
      fetchBooks();

      // reset form
      setTitle("");
      setAuthor("");
      setQuantity("");
      setLocation("");

    } catch (err) {
      setMessage("Create failed");
    }

  };

  return (
    <div>

      <h2>Books</h2>

      {message && <p>{message}</p>}

      {/* BOOK LIST */}

      {books.length === 0 && <p>No books available</p>}

      <ul>
        {books.map((b) => (
          <li key={b._id}>
            {b.title} - {b.author} (qty: {b.quantity}) - {b.location}
          </li>
        ))}
      </ul>

      {/* ADMIN CREATE BOOK */}

      {role === "ADMIN" && (
        <div>

          <h3>Create Book</h3>

          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />

          <input
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <input
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button onClick={createBook}>
            Create Book
          </button>

        </div>
      )}

    </div>
  );
}