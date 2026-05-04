import "./Categories.css";

function Categories({ setFilter }) {
  const data = ["All", "Powder", "Leaves", "Seeds", "Fruits"];

  return (
    <div className="categories">
      <h2>Categories</h2>

      <div className="cat-grid">
        {data.map((item, i) => (
          <div
            key={i}
            className="cat-card"
            onClick={() => setFilter(item)}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;