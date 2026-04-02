import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateNote = () => {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const navigate = useNavigate();

  async function createNote(e) {
    try {
      e.preventDefault();

      axios.defaults.withCredentials = true;

      const { data } = await axios.post(
        "http://localhost:3000/api/note/create-note",
        {
          title,
          text,
        },
      );

      if (data.success) {
        navigate("/");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="login-box create-box">
      <form onSubmit={createNote}>
        <h1>Create Note</h1>
        <input
          type="text"
          placeholder="title"
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          value={title}
        />
        <textarea
          type="password"
          placeholder="Description"
          onChange={(e) => {
            setText(e.target.value);
          }}
          value={text}
          required
          rows={10}
          cols={44}
        />
        <button>Create Note</button>
      </form>
    </div>
  );
};

export default CreateNote;
