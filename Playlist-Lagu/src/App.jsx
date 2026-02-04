import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Greeting() {
  return (
  <>
  <h3>Selamat Datang Di Playlist Lagu</h3>
  </>
  );
}

function Header() {
  return (
    <div className="title">
      <h1>Playlist Lagu</h1>
    </div>
  );
}

function Lagu(props) {
  return (
    <div className="isi">
      <p>Judul Lagu : {props.judul}</p>
      <p>Penyanyi : {props.penyanyi}</p>
      <p>Genre : {props.genre}</p>
    </div>
  );
}

/* ================= APP ================= */

export default function App() {
  const [showForm, setShowForm] = useState(false);
  console.log(showForm);

  const [input, setInput] = useState({
    judul: "",
    penyanyi: "",
    genre: "",
  });

  const playlist = [
    { judul: "Hati-Hati di Jalan", penyanyi: "Tulus", genre: "Pop" },
    { judul: "Monokrom", penyanyi: "Tulus", genre: "Pop" },
    { judul: "Sial", penyanyi: "Mahalini", genre: "Pop" },
    { judul: "Tak Segampang Itu", penyanyi: "Anggi Marito", genre: "Pop" },
    { judul: "Runtuh", penyanyi: "Feby Putri", genre: "Pop" },

    { judul: "Separuh Aku", penyanyi: "NOAH", genre: "Pop Rock" },
    { judul: "Yang Terdalam", penyanyi: "NOAH", genre: "Rock" },
    { judul: "Pelangi di Matamu", penyanyi: "Jamrud", genre: "Rock" },
    { judul: "Kangen", penyanyi: "Dewa 19", genre: "Rock" },
    { judul: "Cukup Siti Nurbaya", penyanyi: "Dewa 19", genre: "Rock" },

    { judul: "Fly Me To The Moon", penyanyi: "Frank Sinatra", genre: "Jazz" },
    { judul: "L.O.V.E", penyanyi: "Nat King Cole", genre: "Jazz" },
    { judul: "Autumn Leaves", penyanyi: "Bill Evans", genre: "Jazz" },
    { judul: "Just The Two of Us", penyanyi: "Grover Washington Jr.", genre: "Jazz" },
    { judul: "Feeling Good", penyanyi: "Michael Bublé", genre: "Jazz" },

    { judul: "Ojo Dibandingke", penyanyi: "Farel Prayoga", genre: "Dangdut" },
    { judul: "Sayang", penyanyi: "Via Vallen", genre: "Dangdut" },
    { judul: "Bojo Galak", penyanyi: "Pendhoza", genre: "Dangdut" },
    { judul: "Lagi Syantik", penyanyi: "Siti Badriah", genre: "Dangdut" },
    { judul: "Pamer Bojo", penyanyi: "Didi Kempot", genre: "Dangdut" },

    { judul: "Lose Yourself", penyanyi: "Eminem", genre: "Hip Hop" },
    { judul: "SICKO MODE", penyanyi: "Travis Scott", genre: "Hip Hop" },
    { judul: "God's Plan", penyanyi: "Drake", genre: "Hip Hop" },
    { judul: "HUMBLE.", penyanyi: "Kendrick Lamar", genre: "Hip Hop" },
    { judul: "Old Town Road", penyanyi: "Lil Nas X", genre: "Hip Hop" },

    { judul: "Faded", penyanyi: "Alan Walker", genre: "EDM" },
    { judul: "Alone", penyanyi: "Marshmello", genre: "EDM" },
    { judul: "Animals", penyanyi: "Martin Garrix", genre: "EDM" },
    { judul: "Wake Me Up", penyanyi: "Avicii", genre: "EDM" },
    { judul: "Titanium", penyanyi: "David Guetta", genre: "EDM" },

    { judul: "Secukupnya", penyanyi: "Hindia", genre: "Indie" },
    { judul: "Rumah Ke Rumah", penyanyi: "Hindia", genre: "Indie" },
    { judul: "Rehat", penyanyi: "Kunto Aji", genre: "Indie" },
    { judul: "Zona Nyaman", penyanyi: "Fourtwnty", genre: "Indie" },
    { judul: "Untuk Perempuan", penyanyi: "Payung Teduh", genre: "Indie" },

    { judul: "Dynamite", penyanyi: "BTS", genre: "K-Pop" },
    { judul: "How You Like That", penyanyi: "BLACKPINK", genre: "K-Pop" },
    { judul: "Love Scenario", penyanyi: "iKON", genre: "K-Pop" },
    { judul: "Next Level", penyanyi: "aespa", genre: "K-Pop" },
    { judul: "Gee", penyanyi: "Girls' Generation", genre: "K-Pop" },

  ];
  
  return (
    <div className="container">
      <Header />
      <Greeting />
      <hr />

      <div className="action bar">
        <button className="btn btn-add" onClick={() => setShowForm(true)}>
          + Tambah Lagu
        </button>
      </div>

      {playlist.map((lagu, index) => (
        <Lagu
          key={index}
          judul={lagu.judul}
          penyanyi={lagu.penyanyi}
          genre={lagu.genre}
        />
      ))}

      {showForm && (
        <div className="modal">
          <form className="modal-box">
            <h3>Form Tambah Lagu</h3>

            <input
              type="text"
              name="judul"
              placeholder="Judul Lagu"
              onChange={(a)=>setInput({...input, judul: a.target.value})}
            />

            <input
              type="text"
              name="penyanyi"
              placeholder="Nama Penyanyi"
              valonChange={(a)=>setInput({...input, penyanyi: a.target.value})}
            />

            <select
              name="genre"
              onChange={(a)=>setInput({...input, genre: a.target.value})}
            >
              <option value="">-- Pilih Genre --</option>
              <option value="Pop">Pop</option>
              <option value="Rock">Rock</option>
              <option value="Jazz">Jazz</option>
              <option value="Dangdut">Dangdut</option>
              <option value="Hip Hop">Hip Hop</option>
            </select>

            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => setShowForm(false)}>
              Cancel
            </button>

            <button type="submit" className="btn btn-save">
              Simpan
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
