import "./App.css";
import ProductTab from "./ProductTab.jsx";

function App() {
  let styles = {
    color: "white",
    backgroundColor: "black",
    borderRadius: "15px",
    textAlign: "center",
  };

  return (
    <div>
      <h2 style={styles}>🎉 Blockbuster Deals | Shop Now 🎉</h2>
      <ProductTab />
    </div>
  );
}

export default App;

// return (
//     <div
//       className="main"
//       style={(backgroundImage = "linearGradient(45deg, orange yellow)")}
//     >
//       <h2 style={styles}>🥳 Blockbuster Deals | Shop Now 🥳</h2>
//       <ProductTab />
//     </div>
//   );
