const DOT_COUNT = 5;

export default function Loading() {
  return (
    <div className="loadingData">
      <div className="loader">
        {Array.from({ length: DOT_COUNT }, (_, index) => (
          <span key={index} style={{ "--i": index }} />
        ))}
      </div>
    </div>
  );
}