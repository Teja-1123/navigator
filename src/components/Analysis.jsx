export default function Analysis({ goToPage }) {
  const buttonStyle = {
    display: "block",
    width: "50%",
    padding: "10px",
    marginBottom: "10px",
    fontSize: "1rem",
    color: "#fff",
    backgroundColor: "#ffc14fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  };
  return (
    <div>
      <h2>Analysis</h2>

      <button
        style={buttonStyle}
        onClick={() =>
          
          goToPage(
            3,
            "Maersk’s results continued to improve year-on-year "
          )
        }
      >
        1- page 3
      </button>

      <button
        style={buttonStyle}
        onClick={() =>
          goToPage(
            5,
            "EBITDA increased to USD 2.3bn (USD 2.1bn)" 
          )
        }
      >
        2-page5
      </button>

      <button
        style={buttonStyle}
        onClick={() => goToPage(15, "Gain on sale of non-current assets")}
      >
        3 - page 15
      </button>
    </div>
  );
}
