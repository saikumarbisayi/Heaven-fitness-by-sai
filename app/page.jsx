export default function Home() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>HEAVEN FITNESS BY SAI</h1>
      <p>Certified Personal Trainer & PCOS Nutrition Coach</p>

      <h3>Programs</h3>
      <ul>
        <li>Fat Loss Transformation</li>
        <li>Muscle Gain & Strength</li>
        <li>PCOS & Special Populations</li>
      </ul>

      <a
        href="https://wa.me/917386613848"
        target="_blank"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "12px 20px",
          background: "black",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px"
        }}
      >
        Book Now on WhatsApp
      </a>
    </div>
  );
}
