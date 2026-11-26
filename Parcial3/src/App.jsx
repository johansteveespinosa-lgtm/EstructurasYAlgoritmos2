import { useMemo, useState } from "react";
import Trie from "./structures/Trie";
import MaxHeap from "./structures/MaxHeap";
import Graph from "./structures/Graph";

import SearchBar from "./components/SearchBar";
import Ranking from "./components/Ranking";
import Recommendations from "./components/Recommendations";

import { songs, connections } from "./data/songs";
import "./styles/main.scss";

export default function App() {
  const [catalog, setCatalog] = useState(songs);
  const [selected, setSelected] = useState(songs[0].title);

  const trie = useMemo(() => {
    const tree = new Trie();
    catalog.forEach(song => tree.insert(song.title));
    return tree;
  }, [catalog]);

  const heap = useMemo(() => {
    const structure = new MaxHeap();
    catalog.forEach(song => structure.insert(song));
    return structure;
  }, [catalog]);

  const graph = useMemo(() => {
    const structure = new Graph();

    catalog.forEach(song => structure.addVertex(song.id));

    connections.forEach(([a, b]) => {
      structure.addEdge(a, b);
    });

    return structure;
  }, [catalog]);

  const currentSong = catalog.find(song => song.title === selected);

  const relatedIds = currentSong
    ? graph.getRecommendations(currentSong.id)
    : [];

  const relatedSongs = catalog.filter(song =>
    relatedIds.includes(song.id)
  );

  function insertSong(title) {
    if (trie.search(title)) return "La cancion ya existe";

    setCatalog(previous => [
      ...previous,
      {
        id: Date.now(),
        title,
        artist: "Desconocido",
        plays: 0,
        genre: "General"
      }
    ]);

    return "Cancion insertada correctamente";
  }

  function playSong(id) {
    setCatalog(previous => previous.map(song =>
      song.id === id
        ? { ...song, plays: song.plays + 1 }
        : song
    ));
  }

  return (
    <div className="app-layout">
  <aside className="sidebar">
    <div className="sidebar-logo">♫ Spotify EDU</div>
    <span className="menu-label">MENU PRINCIPAL</span>

    <nav>
      <a href="#inicio">⌂ Inicio</a>
      <a href="#buscador">⌕ Buscar canciones</a>
      <a href="#ranking">▥ Top canciones</a>
      <a href="#recomendaciones">♫ Recomendaciones</a>
    </nav>

    <div className="sidebar-library">
      <span className="menu-label">TU BIBLIOTECA</span>
      <p>♫ Pop Hits</p>
      <p>♫ Reggaeton Mix</p>
      <p>♫ Top Global</p>
    </div>

    <div className="sidebar-bottom">
      <strong>Spotify EDU</strong>
      <small>Proyecto academico</small>
    </div>
  </aside>

  <main className="dashboard" id="inicio">
      <header>
        <div className="brand">♫ Spotify EDU</div>
        <p>Estructuras y Algoritmos II | Parcial 3</p>
      </header>

      <section className="hero">
        <span>PLATAFORMA MUSICAL EDUCATIVA</span>
        <h1>Descubre tu musica</h1>
        <p>Busca, explora y descubre canciones relacionadas.</p>
      </section>

      <div className="stats">
        <div><strong>{catalog.length}</strong>Canciones</div>
        <div><strong>{connections.length}</strong>Conexiones</div>
        <div><strong>3</strong>Estructuras de datos</div>
      </div>

      <div id="buscador"><SearchBar
        trie={trie}
        onSelect={setSelected}
        onInsert={insertSong}
      /></div>

      <div id="ranking"><Ranking
        songs={heap.getTop(5)}
        onSelect={setSelected}
        onPlay={playSong}
      /></div>

      <div id="recomendaciones"><Recommendations
        selected={selected}
        songs={relatedSongs}
        onSelect={setSelected}
      /></div>

      <footer>Spotify EDU | Proyecto academico 2026</footer>
    </main></div>
  );
}

