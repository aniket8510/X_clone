import PostCard from "../components/PostCard";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { useState, useEffect } from "react";

function BookmarksPage() {
  const { currentUser } = useAuth();
  const [filtered_posts, setFilteredPosts] = useState([]);

  useEffect(() => {
    api
      .getBookmarks()
      .then(setFilteredPosts)
      .catch(() => {});
  }, []);

  const handleToggle = async (postId, field) => {
    try {
      let updated;
      if (field === "likes") updated = await api.toggleLike(postId);
      else if (field === "reposts") updated = await api.toggleRepost(postId);
      else if (field === "bookmarks") updated = await api.toggleBookmark(postId);
      if (!updated) return;
      if (field === "bookmarks" && !updated.bookmarks.includes(currentUser?._id)) {
        setFilteredPosts((prev) => prev.filter((p) => p._id !== postId));
      } else {
        setFilteredPosts((prev) =>
          prev.map((p) => (p._id === updated._id ? updated : p)),
        );
      }
    } catch {
      return;
    }
  };

  const handleDelete = async (postId) => {
    try {
      await api.deletePost(postId);
      setFilteredPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch {
      return;
    }
  };

  if (filtered_posts.length === 0) {
    return (
      <div>
        <h2>Bookmarks</h2>
        <p>No bookmarked posts yet</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Bookmarks</h2>
      {filtered_posts.map((p) => (
        <PostCard
          key={p._id}
          post={p}
          onLike={(id) => handleToggle(id, "likes")}
          onRepost={(id) => handleToggle(id, "reposts")}
          onBookmark={(id) => handleToggle(id, "bookmarks")}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default BookmarksPage;
