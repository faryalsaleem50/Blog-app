import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [blogs, setBlogs] = useState([]);

  const API = "http://localhost:5000/api/blogs";

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(API);
      setBlogs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const createBlog = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);

      if (image) {
        formData.append("image", image);
      }

      await axios.post(API, formData);

      setTitle("");
      setDescription("");
      setImage(null);

      fetchBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchBlogs();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.page}>

      <h1 style={styles.heading}>📝 My Blog App</h1>

      {/* FORM */}
      <form onSubmit={createBlog} style={styles.form}>

        <input
          style={styles.input}
          type="text"
          placeholder="Blog title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Write your blog..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          style={styles.file}
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button style={styles.button} type="submit">
          ➕ Create Blog
        </button>

      </form>

      {/* BLOG LIST */}
      <div style={styles.grid}>

        {blogs.map((blog) => (
          <div key={blog._id} style={styles.card}>

            {blog.image && (
              <img src={blog.image} style={styles.image} />
            )}

            <h3 style={styles.title}>{blog.title}</h3>
            <p style={styles.desc}>{blog.description}</p>

            <button
              style={styles.deleteBtn}
              onClick={() => deleteBlog(blog._id)}
            >
              🗑 Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial",
    background: "#f4f6f8",
    minHeight: "100vh",
    padding: "30px"
  },

  heading: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    maxWidth: "500px",
    margin: "0 auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },

  textarea: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "80px"
  },

  file: {
    marginBottom: "10px"
  },

  button: {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px"
  },

  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    height: "160px",
    objectFit: "cover",
    borderRadius: "10px"
  },

  title: {
    marginTop: "10px"
  },

  desc: {
    fontSize: "14px",
    color: "#555"
  },

  deleteBtn: {
    marginTop: "10px",
    background: "red",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default App;