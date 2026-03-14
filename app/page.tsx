import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{ 
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        fontFamily: "Arial",
       }}
    >
      <div 
        style={{ 
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          width: "500px",
          textAlign: "center",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          color: "#1f2937",
         }}
      >
        <Image 
          src= "/profile.png"
          alt= "FOto Profil"
          width={120}
          height={120}
          style={{ 
            borderRadius: "50%",
            marginBottom: "15px",
           }}
        />
        <h1 style={{ marginBottom: "5px" }}>Rangga Pradita</h1>
        <p style={{  marginBottom: "20px" }}>
          FrontEnd Developer Student JayJay
        </p>

        <hr/>

        <div style={{ textAlign: "left", marginTop: "20px" }}>
          <h3>Perkenalan</h3>
          <p>
            Hallo! perkenalakan Saya Rangga Pradita yang sedang belajar penggembangan web menggunakan React dan Next.js
            di JayJay Course.
          </p>
           <br/>
          <h3>Hobby</h3>
            <ul style={{ paddingLeft: "25px" }}>
              <li>Programing</li>
              <li>Membaca</li>
              <li>Fotografi</li>
            </ul>
          <h3>Pengalaman</h3>
           <ul style={{ paddingLeft: "25px" }}>
            <li>Content Moderator</li>
            <li>AI Trainer</li>
            <li>Data Labeler</li>
           </ul>
        </div>
      </div>
    </main>
  );
}
