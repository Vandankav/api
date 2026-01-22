import { useEffect, useState } from "react";
import api from "../api/axios";
import CardItem from "./CardItem";

export default function ListColumn({ list, lists }) {
  const [cards, setCards] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const fetchCards = async () => {
    const res = await api.get(`/cards/list/${list.id}`);
    setCards(res.data);
  };

  const createCard = async () => {
    if (!title) return;
    await api.post("/cards", {
      title,
      dueDate,
      listId: list.id,
    });
    setTitle("");
    setDueDate("");
    fetchCards();
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 280 }}>
      <h3>{list.name}</h3>

      <input
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button onClick={createCard}>Add Card</button>

      <div style={{ marginTop: 10 }}>
        {cards.map((card) => (
          <CardItem key={card.id} card={card} lists={lists} />
        ))}
      </div>
    </div>
  );
}
