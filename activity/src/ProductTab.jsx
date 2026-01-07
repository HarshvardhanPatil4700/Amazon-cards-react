import Product from "./Product.jsx";

function ProductTab() {
  let styling = {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div style={styling}>
      <Product title="Logitech MX Master 3S" idx={0} />
      <Product title="Apple Pencil (2nd Gen)" idx={1} />
      <Product title="Zebronics Zeb-Transformer" idx={2} />
      <Product title="Portonics Wireless Mouse" idx={3} />
    </div>
  );
}

export default ProductTab;
