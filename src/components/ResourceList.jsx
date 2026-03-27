import ResourceCard from "./ResourceCard";

function ResourceList({ resources }) {
  const availableResources = resources.filter(
    (resource) => resource.available
  );

  const bookedResources = resources.filter(
    (resource) => !resource.available
  );

  return (
    <div>
      {/* AVAILABLE SECTION */}
      <section>
        <h2>Available Resources</h2>

        {availableResources.length === 0 ? (
          <p className="status-text">No resources available</p>
        ) : (
          <div className="resource-list">
            {availableResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        )}
      </section>

      {/* BOOKED SECTION */}
      <section style={{ marginTop: "60px" }}>
        <h2>Booked Resources</h2>

        {bookedResources.length === 0 ? (
          <p className="status-text">No resources booked</p>
        ) : (
          <div className="resource-list">
            {bookedResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ResourceList;