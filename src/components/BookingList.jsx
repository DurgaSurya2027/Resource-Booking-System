function BookingList({ bookings }) {
  if (bookings.length === 0) {
    return <p style={{ textAlign: "center" }}>No bookings yet</p>;
  }

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>My Bookings</h2>

      {bookings.map((booking) => (
        <div
          key={booking.id}
          className="resource-card"
          style={{ maxWidth: "400px", margin: "10px auto" }}
        >
          <p><strong>Resource:</strong> {booking.resourceName}</p>
          <p><strong>Booked By:</strong> {booking.userName}</p>
        </div>
      ))}
    </div>
  );
}

export default BookingList;