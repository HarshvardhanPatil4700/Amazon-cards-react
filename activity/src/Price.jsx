export default function Price({ oldPrice, newPrice }) {
  let oldStyle = {
    textDecoration: "line-through",
    color: "red",
    padding: "100px",
  };
  let newStyles = {
    fontWeight: "bold",
  };
  let stylePrice = {
    backgroundColor: "#e0c367",
    height: "53px",
  };
  return (
    <div style={stylePrice}>
      <span style={oldStyle}>{oldPrice}</span>
      &nbsp; &nbsp;&nbsp;
      <span style={newStyles}>{newPrice}</span>
    </div>
  );
  // span :- it is an inline element used to group inline-elements in a document (to bring both prices in same line)
  // &nbsp(non breaking spaces) :- it is used to add space between two elements
}
