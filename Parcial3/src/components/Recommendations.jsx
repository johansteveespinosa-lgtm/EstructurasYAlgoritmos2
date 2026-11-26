export default function Recommendations({ selected, songs, onSelect }) {
  return (
    <section className="panel">
      <span className="tag">GRAFO NO DIRIGIDO</span>
      <h2>Canciones relacionadas</h2>
      <p>Cancion seleccionada: {selected || "Ninguna"}</p>

      <div className="recommendations">
        {songs.map(song => (
          <div className="music-card" key={song.id}
            onClick={() => onSelect(song.title)}>
            <div className="album">♫</div>
            <strong>{song.title}</strong>
            <small>{song.artist}</small>
          </div>
        ))}
      </div>

      {songs.length === 0 && (
        <p>No hay canciones relacionadas.</p>
      )}
    </section>
  );
}
