const DOT_COUNT = 5;

export default function Loading({ size = "md" }) {
  return (
    <div className={`loadingData ${size === "sm" ? "loadingData-sm" : ""}`}>
      <div className="loader">
        {Array.from({ length: DOT_COUNT }, (_, index) => (
          <span key={index} style={{ "--i": index }} />
        ))}
      </div>
    </div>
  );
}