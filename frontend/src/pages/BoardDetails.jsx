import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import ListColumn from "../components/ListColumn";

export default function BoardDetails() {
  const { id } = useParams();
  const [lists, setLists] = useState([]);
  const [listName, setListName] = useState("");

  const fetchLists = async () => {
    const res = await api.get(`/lists/board/${id}`);
    setLists(res.data);
  };

  const createList = async () => {
    if (!listName) return;
    await api.post("/lists", { name: listName, boardId: id });
    setListName("");
    fetchLists();
  };

  useEffect(() => {
    fetchLists();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Board #{id}</h2>

      <input
        placeholder="New list"
        value={listName}
        onChange={(e) => setListName(e.target.value)}
      />
      <button onClick={createList}>Add List</button>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {lists.map((list) => (
          <ListColumn key={list.id} list={list} lists={lists} />
        ))}
      </div>
    </div>
  );
}
