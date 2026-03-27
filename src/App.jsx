import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ResourceDetails from "./pages/ResourceDetails";
import resourcesData from "./data";

function App() {
  const [resources, setResources] = useState(resourcesData);
  const [bookings, setBookings] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleBooking = (resourceId, userName) => {
    setResources((prev) =>
      prev.map((r) =>
        r.id === resourceId ? { ...r, available: false } : r
      )
    );

    const resource = resources.find((r) => r.id === resourceId);

    setBookings((prev) => [
      ...prev,
      {
        id: Date.now(),
        resourceName: resource.name,
        userName,
      },
    ]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              resources={resources}
              bookings={bookings}
              isLoggedIn={isLoggedIn}
            />
          }
        />
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/resource/:id"
          element={
            <ResourceDetails
              resources={resources}
              onBook={handleBooking}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;