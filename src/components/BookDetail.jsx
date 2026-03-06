import { useState } from "react";

export default function BookDetail() {

  const [bookId, setBookId] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  // UPDATE BOOK
  const updateBook = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/books/${bookId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            title: title
          })
        }
      );

      const data = await res.json();
      setMessage(data.message);

    } catch (err) {
      setMessage("Update failed");
    }

  };

  // DELETE BOOK
  const deleteBook = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/books/${bookId}`,
        {
          method: "DELETE",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );

      const data = await res.json();
      setMessage(data.message);

    } catch (err) {
      setMessage("Delete failed");
    }

  };

  return (
    <div>

      <h2>Book Detail</h2>

      <input
        type="text"
        placeholder="Book ID"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
      />

      <input
        type="text"
        placeholder="New Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div>

        <button onClick={updateBook}>
          Update Book
        </button>

        <button onClick={deleteBook}>
          Delete Book
        </button>

      </div>

      <p>{message}</p>

    </div>
  );
}