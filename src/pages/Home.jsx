import { Navigate } from "react-router-dom";
import ResourceList from "../components/ResourceList";
import BookingList from "../components/BookingList";

function Home({ resources, bookings, isLoggedIn }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container">
      <h1>Resource Booking System</h1>
      <ResourceList resources={resources} />
      <BookingList bookings={bookings} />
    </div>
  );
}

export default Home;