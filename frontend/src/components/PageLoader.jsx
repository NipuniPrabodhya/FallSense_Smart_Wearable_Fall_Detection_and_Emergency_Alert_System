import { LoaderCircle } from "lucide-react";

export default function PageLoader() {
  return (
    <div
      className="page-loader"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        size={36}
        className="loading-spinner"
        aria-hidden="true"
      />

      <h3>Loading page...</h3>

      <p>Please wait while FallSense loads the page.</p>
    </div>
  );
}