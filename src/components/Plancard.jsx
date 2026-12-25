function Plancard({
  title,
  price,
  desc,
  textButton,
  handeleselected,
  isActive,bilingToggle
}) {
  return (
    <div
      className={`card ${isActive ? "active" : ""}`}
      onClick={handeleselected}
    >
      <h3>{title}</h3>
      <p className="price">{price}</p>
      <p  >per month {bilingToggle==="monthly"?"mounth":"year"}</p>
      <p>{desc}</p>
      <button>{textButton}</button>
    </div>
  );
}
export default Plancard;
