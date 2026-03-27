import { useState } from "react";

function BookingForm({ resourceId, onBook }) {
  const [userName, setUserName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onBook(resourceId, userName); 
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <label>User Name</label>
      <input
        type="text"
        required
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      <button type="submit">Confirm Booking</button>
    </form>
  );
}

export default BookingForm;