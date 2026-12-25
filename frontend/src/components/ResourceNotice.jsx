export default function ResourceNotice({ resource }) {
  if (resource.error) {
    return (
      <p className="filter-error" role="alert">
        {resource.error}. Data may be unavailable or outdated.
      </p>
    );
  }

  if (resource.loading) {
    return <p role="status">Loading backend data...</p>;
  }

  return null;
}
