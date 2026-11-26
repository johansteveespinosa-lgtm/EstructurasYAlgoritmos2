export default function Ranking({ songs, onSelect, onPlay }) {
  return (
    <section className="panel">
      <span className="tag">MAX HEAP</span>
      <h2>Top 5 canciones populares</h2>

      {songs.map((song, index) => (
        <div className="song-row" key={song.id}>
          <span className="position">{index + 1}</span>
          <div className="cover">♫</div>

          <div className="song-info"
            onClick={() => onSelect(song.title)}>
            <strong>{song.title}</strong>
            <small>{song.artist}</small>
          </div>

          <span>{song.plays.toLocaleString("es-CO")}</span>

          <button onClick={() => onPlay(song.id)}>▶</button>
        </div>
      ))}
    </section>
  );
}
