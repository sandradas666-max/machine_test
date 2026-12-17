
import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";

function ShortRedirect() {
  const { shortCode } = useParams();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  const storageKey = `urls_${currentUser.email}`;

  const shortUrls = JSON.parse(
    localStorage.getItem(storageKey) || "[]"
  );

  const matchedUrl = shortUrls.find(
    (item) => item.shortCode === shortCode
  );

  useEffect(() => {
    if (matchedUrl) {
      window.location.replace(matchedUrl.originalUrl);
    }
  }, [matchedUrl]);

  if (!matchedUrl) {
    return <h2>Short URL not found!</h2>;
  }

  return <h2>Redirecting to original URL...</h2>;
}

export default ShortRedirect;
