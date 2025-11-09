import { useEffect, useState } from "react";

export default function Loading({ delay = 1000 }) {
  const [showLoading, setShowLoading] = useState(false);
  //let timeoutId: ReturnType<typeof setTimeout>;

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setShowLoading(true);
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [delay]);

  return (
    <div>
      {showLoading && (
        <p style={{ textAlign: "center", fontSize: "36px" }}>...loading</p>
      )}
    </div>
  );
}
