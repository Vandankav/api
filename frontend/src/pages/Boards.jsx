import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Boards() {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState("");

  const fetchBoards = async () => {
    const res = await api.get("/boards");
    setBoards(res.data);
  };

  const createBoard = async () => {
    try {
      if (!name) {
        alert("Board name required");
        return;
      }

      await api.post("/boards", { name });
      alert("Board created successfully");
      setName("");
      fetchBoards();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create board");
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Boards</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={createBoard}>Add</button>

      <ul>
        {boards.map((b) => (
          <li
            key={b.id}
            onClick={() => (window.location.href = `/boards/${b.id}`)}
          >
            {b.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
