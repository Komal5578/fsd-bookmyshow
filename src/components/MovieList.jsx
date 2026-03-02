import MovieCard from "./MovieCard";

function MovieList({ movies, addBooking }) {
  return (
    <div style={{ padding: "30px" }}>
        <h2
  style={{
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "28px",
    fontWeight: "bold",
    color: "#222",
  }}
>
  Now Showing
</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 20px",
        }}
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            addBooking={addBooking}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieList;