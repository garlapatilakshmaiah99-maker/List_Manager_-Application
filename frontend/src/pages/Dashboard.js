import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Dashboard() {
  const { token } = useAuth();

  const [books, setBooks] = useState([]);
  const [editingBookId, setEditingBookId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "Fiction",
    status: "Reading"
  });

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [status, setStatus] = useState("");
  const [sort, setSort] = useState("latest");

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  async function getBooks() {
    try {
      const response = await axios.get(
        `http://localhost:9000/api/books?search=${search}&genre=${genre}&status=${status}&sort=${sort}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBooks(response.data.books);
    } catch (error) {
      console.log(error);
    }
  }

  async function addBook(event) {
    event.preventDefault();

    try {
      await axios.post("http://localhost:9000/api/books", formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setFormData({
        title: "",
        author: "",
        genre: "Fiction",
        status: "Reading"
      });

      getBooks();
    } catch (error) {
      console.log(error);
    }
  }

  function handleEdit(book) {
    setEditingBookId(book._id);

    setFormData({
      title: book.title,
      author: book.author,
      genre: book.genre,
      status: book.status
    });
  }

  async function updateBook(event) {
    event.preventDefault();

    try {
      await axios.put(
        `http://localhost:9000/api/books/${editingBookId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setEditingBookId(null);

      setFormData({
        title: "",
        author: "",
        genre: "Fiction",
        status: "Reading"
      });

      getBooks();
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteBook(id) {
    try {
      await axios.delete(`http://localhost:9000/api/books/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      getBooks();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getBooks();
  }, [search, genre, status, sort]);

  return (
    <div>
      <Navbar />

      <div className="dashboard">
        <h2>My Reading List</h2>

        <form
          className="book-form"
          onSubmit={editingBookId ? updateBook : addBook}
        >
          <input
            type="text"
            name="title"
            placeholder="Book title"
            value={formData.title}
            onChange={handleChange}
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
          />

          <select name="genre" value={formData.genre} onChange={handleChange}>
            <option>Fiction</option>
            <option>Non-Fiction</option>
            <option>Science</option>
            <option>History</option>
            <option>Self-Help</option>
            <option>Others</option>
          </select>

          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Reading</option>
            <option>Completed</option>
            <option>Wishlist</option>
          </select>

          <button type="submit">
            {editingBookId ? "Update Book" : "Add Book"}
          </button>
        </form>

        <div className="filters">
          <input
            type="text"
            placeholder="Search by title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          >
            <option value="">All Genres</option>
            <option>Fiction</option>
            <option>Non-Fiction</option>
            <option>Science</option>
            <option>History</option>
            <option>Self-Help</option>
            <option>Others</option>
          </select>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">All Status</option>
            <option>Reading</option>
            <option>Completed</option>
            <option>Wishlist</option>
          </select>

          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>

        <div className="book-list">
          {books.length === 0 ? (
            <p>No books found</p>
          ) : (
            books.map((book) => (
              <div className="book-card" key={book._id}>
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>Genre: {book.genre}</p>
                <p>Status: {book.status}</p>

                <button onClick={() => handleEdit(book)}>Edit</button>
                <button onClick={() => deleteBook(book._id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;