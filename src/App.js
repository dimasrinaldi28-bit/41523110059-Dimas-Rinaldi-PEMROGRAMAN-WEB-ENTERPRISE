import "./App.css";

function Profile({ image, size }) {
  return (
    <img
      src={image}
      alt="Foto"
      width={size}
      height={size}
      style={{
        margin: "15px",
        borderRadius: "50%",
        objectFit: "cover",
      }}
    />
  );
}

function TugasRonaldo() {
  return (
    <div
      style={{
        backgroundColor: "#e6e6e6",
        padding: "20px",
        marginTop: "30px",
        borderRadius: "10px",
        width: "320px",
      }}
    >
      <h3>Daftar Tugas Neymar</h3>

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s"
        alt="Ronaldo"
        width="100"
        height="100"
        style={{
          marginBottom: "10px",
          borderRadius: "10px",
        }}
      />

      <ul style={{ textAlign: "left" }}>
        <li>Piala Dunia 2026</li>
        <li>1000 Gol</li>
        <li>Juara League Arab Saudi</li>
      </ul>
    </div>
  );
}

function App() {
  return (
    <div
      style={{
        backgroundColor: "#d3d3d3",
        padding: "30px",
        textAlign: "center",
        minHeight: "100vh",
      }}
    >
      <h2>Mega Bintang Sepakbola</h2>

      {/* 3 GAMBAR BESAR */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="120" />
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="120" />
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="120" />
      </div>

      {/* CARD TUGAS */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <TugasRonaldo />
      </div>

      {/* 3 GAMBAR KECIL DI BAWAH CARD */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "30px" }}>
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="100" />
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="70" />
        <Profile image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9jmABo1qNFwmJ9j82qnH8d8f6JjJtcHIMDg&s" size="50" />
      </div>
    </div>
  );
}

export default App;