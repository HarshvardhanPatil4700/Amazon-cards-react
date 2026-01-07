import "./Product.css";
import Price from "./Price.jsx";

let styleForBuy = {
  marginTop: "0px",
  width: "250px",
  height: "40px",
  color: "white",
  paddingBottom: "0px",
  backgroundColor: "#000000",
  borderBottomLeftRadius: "15px",
  borderBottomRightRadius: "15px",
};

function addToCart() {
  console.log(`Added to cart...`);
}

function Product({ title, idx }) {
  let oldPrice = ["₹12,495", "₹11,900", "₹1,599", "₹599"];
  let newPrice = ["₹8,999", "₹9,190", "₹899", "₹278"];
  let description = [
    ["8,000 DPI", "5 programmable buttons"],
    ["Intuitive surface", "Designed for Ipad Pro"],
    ["Designed for Ipad Pro", "Intuitive surface"],
    ["Wireless", "Ergonomic design"],
  ];
  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>
      <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />
      <button style={styleForBuy} onClick={addToCart}>
        Buy now
      </button>
    </div>
  );
}

export default Product;
