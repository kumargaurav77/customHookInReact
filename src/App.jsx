import useFetch from "./useFetch";
import "./App.css";

function App() {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  return (
    <div className="app">
      <h1 className="title">Photos</h1>

      {loading && <p className="loading">Loading photos...</p>}
      {error && <p className="error">{error}</p>}

      <div className="grid">
        {data.map((item) => (
          <div className="card" key={item.id}>
            <div className="tag">{item.category?.name}</div>

            <img
              src={item.images[0]}
              alt={item.title}
              className="photo"
            />

            <p className="caption">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
