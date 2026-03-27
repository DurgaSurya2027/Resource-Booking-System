import { useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";

function ResourceDetails({ resources, onBook }) {
  const { id } = useParams();
  const resource = resources.find((r) => r.id === Number(id));

  return (
    <div className="container">
      <h2>{resource.name}</h2>

      <p className={resource.available ? "available" : "booked"}>
        {resource.available ? "Available" : "Booked"}
      </p>

      {resource.available && (
        <BookingForm
          resourceId={resource.id}
          onBook={onBook}
        />
      )}
    </div>
  );
}

export default ResourceDetails;