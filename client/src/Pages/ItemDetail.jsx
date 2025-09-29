import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemService } from "../services/api";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    ItemService.get(id).then(setItem);
  }, [id]);

  if (!item) return <p>Loading...</p>;

  return (
    <div>
      <h2>{item.title}</h2>
      <p>Author: {item.author}</p>
      <p>Type: {item.type}</p>
      <p>Status: {item.status}</p>
    </div>
  );
}
