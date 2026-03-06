import { useState } from "react";

export default function BookBorrow() {

  const [bookId, setBookId] = useState("");
  const [message, setMessage] = useState("");

  const borrowBook = async () => {
    try {

      const token = localStorage.getItem("token");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/api/borrow`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            bookId: bookId
          })
        }
      );

      const data = await res.json();
      setMessage(data.message);

    } catch (err) {
      setMessage("Error requesting book");
    }
  };

  return (
    <div>
      <h2>Borrow Book</h2>

      <input
        type="text"
        placeholder="Enter Book ID"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
      />

      <button onClick={borrowBook}>
        Request Book
      </button>

      <p>{message}</p>
    </div>
  );
}