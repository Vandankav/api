import { useEffect, useState } from "react";
import api from "../api/axios";

export default function CardItem({ card, lists }) {
  const [file, setFile] = useState(null);
  const [attachments, setAttachments] = useState([]);
  const [showAttachments, setShowAttachments] = useState(false);

  const [targetList, setTargetList] = useState(card.listId);
  const [position, setPosition] = useState(card.position);

  const uploadAttachment = async () => {
    try {
      if (!file) {
        alert("Select a file first");
        return;
      }

      const formData = new FormData();
      formData.append("file", file);

      await api.post(`/attachments/${card.id}`, formData);
      alert("Attachment uploaded");
      setFile(null);
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  const fetchAttachments = async () => {
    const res = await api.get(`/attachments/${card.id}`);
    setAttachments(res.data);
  };

  const moveCard = async () => {
    try {
      await api.put(`/cards/${card.id}/move`, {
        newListId: targetList,
        newPosition: Number(position),
      });
      alert("Card moved successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to move card");
    }
  };

  useEffect(() => {
    if (showAttachments) fetchAttachments();
  }, [showAttachments]);

  return (
    <div style={{ border: "1px solid #999", padding: 8, marginBottom: 8 }}>
      <b>{card.title}</b>

      {card.dueDate && (
        <div style={{ fontSize: 12 }}>
          Due: {new Date(card.dueDate).toLocaleDateString()}
        </div>
      )}

      <div style={{ marginTop: 6 }}>
        <select
          value={targetList}
          onChange={(e) => setTargetList(e.target.value)}
        >
          {lists.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          style={{ width: 50, marginLeft: 4 }}
        />

        <button onClick={moveCard}>Move</button>
      </div>

      <div style={{ marginTop: 6 }}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button onClick={uploadAttachment}>Upload</button>

        <button onClick={() => setShowAttachments(!showAttachments)}>
          {showAttachments ? "Hide" : "Show"} Attachments
        </button>

        {showAttachments &&
          attachments.map((a) => (
            <div key={a.id}>
              <a
                href={`http://localhost:5000${a.fileUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                {a.fileUrl}
              </a>
            </div>
          ))}
      </div>
    </div>
  );
}
