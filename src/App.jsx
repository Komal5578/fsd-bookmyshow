import { useState } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import BookingCart from "./components/BookingCart";

import avengers from "./assets/avengers.jpg";
import batman from "./assets/batman.jpg";
import jawan from "./assets/jawan.jpg";
import inception from "./assets/inception.jpg";
import mardaani3 from "./assets/mardaani3.jpg";
import romeo from "./assets/romeo.png";
import dhurandhar from "./assets/dhurandhar.jpg";
import border2 from "./assets/border2.jpg";

function App() {
 
   const movies = [
  { id: 1, title: "Avengers", type: "Action / Superhero", price: 300, image: avengers },
  { id: 2, title: "Batman", type: "Action / Crime", price: 250, image: batman },
  { id: 3, title: "Jawan", type: "Action / Thriller", price: 200, image: jawan },
  { id: 4, title: "Inception", type: "Sci-Fi / Thriller", price: 280, image: inception },
  { id: 5, title: "Mardaani3", type: "Crime / Drama", price: 400, image: mardaani3 },
  { id: 6, title: "Romeo", type: "Romance", price: 200, image: romeo },
  { id: 7, title: "Dhurandhar", type: "Action", price: 500, image: dhurandhar },
  { id: 8, title: "Border2", type: "War / Drama", price: 480, image: border2 },
];


  const [bookings, setBookings] = useState([]);

  function addBooking(movie) {
    setBookings([...bookings, movie]);
  }

  function removeBooking(index) {
    setBookings(bookings.filter((_, i) => i !== index));
  }

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh", paddingTop: "15px" }}>
      <Header totalTickets={bookings.length} />
      <MovieList movies={movies} addBooking={addBooking} />
      <BookingCart bookings={bookings} removeBooking={removeBooking} />
    </div>
  );
}

export default App;