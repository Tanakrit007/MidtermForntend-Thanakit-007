import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ItemService } from "../services/api";

export default function ItemCreate() {
  const [form, setForm] = useState({ type: "BOOK", title: "", author: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await ItemService.create(form);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Item</h2>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="author" placeholder="Author" onChange={handleChange} />
      <select name="type" onChange={handleChange}>
        <option>BOOK</option>
        <option>JOURNAL</option>
        <option>COMIC</option>
      </select>
      <button type="submit">Save</button>
    </form>
  );
}
