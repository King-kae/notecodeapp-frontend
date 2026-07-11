import { useState } from "react";

export default function Header({ onLoad }) {
  const [value, setValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onLoad(value.trim());
    setValue("");
  }

  return (
    <header className="header">
      <div className="brand">
        <div className="chip">&lt;/&gt;</div>
        <div>
          <h1>NoteCode</h1>
          <span className="tag">pin a snippet to the board</span>
        </div>
      </div>
      <form className="load-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Paste a snippet ID…"
          autoComplete="off"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit" className="btn-ghost">
          Open
        </button>
      </form>
    </header>
  );
}
