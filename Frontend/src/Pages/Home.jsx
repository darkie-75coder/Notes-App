import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Home = () => {
  const navigate = useNavigate();

  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        axios.defaults.withCredentials = true;
        const { data } = await axios.get(
          "http://localhost:3000/api/note/notes",
        );

        if (data.success) {
          setNotes(data.Note);
        } else {
          navigate("/login");
          toast.warn("Plz login before creating notes");
        }
      } catch (err) {
        toast.error(err.message);
        console.log(err);
      }
    }

    getData();
  }, []);

  return (
    <div className="notes">
      {notes.map((note) => {
        return (
          <div className="note">
            <h1>{note.Title}</h1>
            <p>{note.text}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
