<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Church Songs with Chords</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f2f2f2;
      margin: 0;
      padding: 0;
    }

    header {
      background: #2c3e50;
      color: white;
      padding: 1rem;
      text-align: center;
    }

    .container {
      max-width: 900px;
      margin: 20px auto;
      background: white;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      padding: 20px;
    }

    .search-box, .input-box, select, textarea {
      width: 100%;
      padding: 10px;
      margin-bottom: 10px;
      font-size: 16px;
    }

    .song-list {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .song-btn {
      padding: 10px;
      background: #ecf0f1;
      border: none;
      border-radius: 5px;
      text-align: left;
      cursor: pointer;
      font-size: 16px;
    }

    .song-btn:hover {
      background: #d0d7de;
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 10px;
    }

    .control-btn {
      padding: 8px 12px;
      border: none;
      border-radius: 5px;
      background: #3498db;
      color: white;
      cursor: pointer;
    }

    .control-btn:hover {
      background: #2980b9;
    }

    .song-display {
      margin-top: 10px;
      padding: 15px;
      background: #fafafa;
      border-radius: 5px;
      white-space: pre-wrap;
      font-family: monospace;
    }

    .add-form {
      margin-top: 20px;
      padding: 15px;
      border-top: 1px solid #ddd;
    }

    footer {
      text-align: center;
      margin-top: 20px;
      color: #777;
      font-size: 14px;
    }

    @media print {
      body {
        background: white;
      }
      header, .search-box, .song-list, .controls, .add-form, footer {
        display: none;
      }
      .container {
        box-shadow: none;
        margin: 0;
      }
      .song-display {
        font-size: 14px;
      }
    }
  </style>
</head>
<body>
  <header>
    <h1>🎵 Church Songs with Chords</h1>
    <p>Transpose • Print • Share • Add Songs</p>
  </header>

  <div class="container">
    <input
      type="text"
      id="search"
      class="search-box"
      placeholder="Search songs..."
      onkeyup="filterSongs()"
    />

    <div id="songList" class="song-list"></div>

    <div class="controls">
      <button class="control-btn" onclick="transpose(-1)">⬇️ Key Down</button>
      <button class="control-btn" onclick="transpose(1)">⬆️ Key Up</button>
      <button class="control-btn" onclick="window.print()">🖨️ Print / PDF</button>
      <button class="control-btn" onclick="copyLink()">🔗 Share Link</button>
    </div>

    <div id="songDisplay" class="song-display">
      Select a song to view lyrics and chords
    </div>

    <div class="add-form">
      <h3>➕ Add New Song</h3>
      <input id="newTitle" class="input-box" placeholder="Song Title" />
      <input id="newKey" class="input-box" placeholder="Key (e.g. G, C, D)" />
      <textarea id="newContent" rows="6" placeholder="Paste lyrics and chords here"></textarea>
      <button class="control-btn" onclick="addSong()">Add Song</button>
    </div>
  </div>

  <footer>
    <p>Built for Church Worship Use • Glory to God ✝️</p>
  </footer>

  <script>
    const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

    let songs = [
      {
        title: "Amazing Grace",
        key: "G",
        content: `Key: G

G   C   G
Amazing grace, how sweet the sound
    D         G
That saved a wretch like me
G      C       G
I once was lost, but now am found
    D        G
Was blind, but now I see`,
      },
      {
        title: "How Great Is Our God",
        key: "C",
        content: `Key: C

C
The splendor of the King
Am
Clothed in majesty
F
Let all the earth rejoice
G
All the earth rejoice`,
      },
      {
        title: "10,000 Reasons",
        key: "G",
        content: `Key: G

G           D
Bless the Lord O my soul
Em          C
O my soul
G             D
Worship His holy name
Em              C
Sing like never before`,
      },
    ];

    let currentSong = null;

    function displaySongs(list) {
      const songList = document.getElementById("songList");
      songList.innerHTML = "";

      list.forEach((song) => {
        const btn = document.createElement("button");
        btn.className = "song-btn";
        btn.textContent = `${song.title} (Key: ${song.key})`;
        btn.onclick = () => showSong(song);
        songList.appendChild(btn);
      });
    }

    function showSong(song) {
      currentSong = JSON.parse(JSON.stringify(song));
      document.getElementById("songDisplay").textContent = song.content;
    }

    function filterSongs() {
      const query = document.getElementById("search").value.toLowerCase();
      const filtered = songs.filter((song) =>
        song.title.toLowerCase().includes(query)
      );
      displaySongs(filtered);
    }

    function transpose(step) {
      if (!currentSong) return;

      let text = currentSong.content;

      notes.forEach((note, i) => {
        const newNote = notes[(i + step + notes.length) % notes.length];
        const regex = new RegExp(`\\b${note}\\b`, "g");
        text = text.replace(regex, newNote);
      });

      currentSong.content = text;
      document.getElementById("songDisplay").textContent = text;
    }

    function addSong() {
      const title = document.getElementById("newTitle").value.trim();
      const key = document.getElementById("newKey").value.trim();
      const content = document.getElementById("newContent").value.trim();

      if (!title || !key || !content) {
        alert("Please fill in all fields");
        return;
      }

      const song = {
        title,
        key,
        content: `Key: ${key}\n\n${content}`
      };

      songs.push(song);
      displaySongs(songs);

      document.getElementById("newTitle").value = "";
      document.getElementById("newKey").value = "";
      document.getElementById("newContent").value = "";

      alert("Song added! (Note: Songs reset when page refreshes)");
    }

    function copyLink() {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied! Share this with your worship team.");
    }

    // Initial load
    displaySongs(songs);
  </script>
</body>
</html>
