// firebase-likes.js
// Separate script handling Firebase Realtime Database likes + localStorage one-like lock

(function () {
  // Replace with your actual Firebase Realtime Database URL (no trailing slash)
  const FIREBASE_DB_URL = "https://mrindiangamerdb-default-rtdb.firebaseio.com";
  const LIKES_ENDPOINT = FIREBASE_DB_URL + "/siteStats/likes.json";
  const STORAGE_KEY = "ece_portal_user_liked_v1";

  // Check if this browser has already liked
  function hasUserLiked() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch (e) {
      return false;
    }
  }

  // Mark this browser as having liked
  function markUserLiked() {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch (e) {
      // Ignore storage quota/privacy errors
    }
  }

  // Fetch current total likes from Firebase
  async function fetchLikeCount() {
    try {
      const res = await fetch(LIKES_ENDPOINT);
      if (!res.ok) throw new Error("Failed to fetch likes");
      const data = await res.json();
      return typeof data === "number" ? data : 0;
    } catch (err) {
      console.error("Firebase fetchLikeCount error:", err);
      return 0;
    }
  }

  // Increment like count in Firebase once per user
  async function submitLike() {
    if (hasUserLiked()) {
      const current = await fetchLikeCount();
      return { count: current, alreadyLiked: true };
    }

    try {
      // 1. Read latest count first
      const current = await fetchLikeCount();
      const nextCount = current + 1;

      // 2. Write updated count to Firebase
      const res = await fetch(LIKES_ENDPOINT, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextCount),
      });

      if (!res.ok) throw new Error("Failed to update likes");

      // 3. Lock in localStorage so user cannot like again
      markUserLiked();
      return { count: nextCount, alreadyLiked: true };
    } catch (err) {
      console.error("Firebase submitLike error:", err);
      const fallback = await fetchLikeCount();
      return { count: fallback, alreadyLiked: hasUserLiked() };
    }
  }

  // Expose clean API for React in index_2.html
  window.LikeService = {
    hasUserLiked,
    fetchLikeCount,
    submitLike,
  };
})();