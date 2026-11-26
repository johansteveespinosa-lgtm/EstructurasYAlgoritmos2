export const songs = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", plays: 9800, genre: "Pop" },
  { id: 2, title: "Save Your Tears", artist: "The Weeknd", plays: 8500, genre: "Pop" },
  { id: 3, title: "Starboy", artist: "The Weeknd", plays: 9200, genre: "Pop" },
  { id: 4, title: "Shape of You", artist: "Ed Sheeran", plays: 7800, genre: "Pop" },
  { id: 5, title: "Perfect", artist: "Ed Sheeran", plays: 6500, genre: "Pop" },
  { id: 6, title: "Flowers", artist: "Miley Cyrus", plays: 7200, genre: "Pop" },
  { id: 7, title: "As It Was", artist: "Harry Styles", plays: 8900, genre: "Pop" },
  { id: 8, title: "Tití Me Preguntó", artist: "Bad Bunny", plays: 8100, genre: "Reggaeton" },
  { id: 9, title: "Me Porto Bonito", artist: "Bad Bunny", plays: 7600, genre: "Reggaeton" },
  { id: 10, title: "Provenza", artist: "Karol G", plays: 6900, genre: "Reggaeton" }
];

export const connections = [
  [1, 2], [1, 3], [2, 3],
  [4, 5], [4, 7], [5, 6],
  [6, 7], [8, 9], [8, 10], [9, 10]
];
