import Loading from "./Loading";

export default function LoadingPage() {
  return (
    <div className="side loading-page">
      <div className="secondary-decoration decoration"></div>
      <div className="side-wrapper">
        <p className="title secondary-title">Loading data...</p>
        <Loading />
      </div>
    </div>
  );
}