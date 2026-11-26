import { useState } from "react";

export default function SearchBar({ trie, onSelect, onInsert }) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  const suggestions = query.trim()
    ? trie.suggest(query.trim())
    : [];

  return (
    <section className="panel">
      <span className="tag">TRIE</span>
      <h2>Buscador predictivo</h2>
      <input
        placeholder="Escribe el titulo de una cancion..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setMessage("");
        }}
      />

      <div className="actions">
        <button onClick={() => {
          if (!query.trim()) return;
          setMessage(trie.search(query.trim())
            ? "La cancion existe"
            : "La cancion no existe");
        }}>Buscar</button>

        <button onClick={() => {
          if (!query.trim()) return;
          setMessage(onInsert(query.trim()));
        }}>Insertar</button>
      </div>

      <p>{message}</p>

      <div className="suggestions">
        {suggestions.map(title => (
          <button key={title} onClick={() => {
            setQuery(title);
            onSelect(title);
          }}>
            {title}
          </button>
        ))}
      </div>
    </section>
  );
}
