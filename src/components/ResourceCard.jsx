import { Link } from "react-router-dom";

function ResourceCard({ resource }) {
    return (
        <div className="resource-card">
            <h3>{resource.name}</h3>

            <p className={resource.available ? "available" : "booked"}>
                {resource.available ? "Available" : "Booked"}
            </p>

            <Link to={`/resource/${resource.id}`}>
                <button disabled={!resource.available}>
                    Book Resource
                </button>
            </Link>
        </div>
    );
}

export default ResourceCard;