import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ItemService } from "../services/api";

export default function Home() {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    const data = await ItemService.list();
    setItems(data);
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this item?")) {
      await ItemService.remove(id);
      loadItems();
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div>
      <h2>All Items</h2>
      <ul>
        {items.map((item) => (
          <li key={item.itemId}>
            <Link to={`/items/${item.itemId}`}>{item.title}</Link> ({item.type})
            <button onClick={() => handleDelete(item.itemId)}>Delete</button>
            <Link to={`/items/${item.itemId}/edit`}>Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
