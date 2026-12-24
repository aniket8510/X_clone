import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import PostCard from "../components/PostCard";
import PostComposer from "../components/PostComposer";
import api from "../services/api";

function ThreadPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [main_post, setMainPost] = useState(null);
  const [post_replies, setReplies] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchedIdRef = useRef(null);

  useEffect(() => {
    if (fetchedIdRef.current === id) return;
    fetchedIdRef.current = id;
    setLoading(true);
    api
      .getPostThread(id)
      .then((d) => {
        setMainPost(d.post);
        setReplies(d.replies);
      })
      .catch(() => setMainPost(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!main_post) {
    return <p> Post not Found</p>;
  }

  const handleReply = async (text) => {
    const new_reply = await api.createReply(id, { content: text });
    setReplies((prev) => [...prev, new_reply]);
    setMainPost((prev) =>
      prev ? { ...prev, reply_count: (prev.reply_count ?? 0) + 1 } : prev,
    );
  };

  const handleToggle = async (postId, field) => {
    try {
      let updated;
      if (field === "likes") updated = await api.toggleLike(postId);
      else if (field === "reposts") updated = await api.toggleRepost(postId);
      else if (field === "bookmarks") updated = await api.toggleBookmark(postId);
      if (!updated) return;
      if (main_post._id === updated._id) setMainPost(updated);
      setReplies((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
    } catch {
      return;
    }
  };

  const handleDelete = async (postId) => {
    try {
      await api.deletePost(postId);
      if (main_post._id === postId) navigate("/");
      else {
        setReplies((prev) => prev.filter((r) => r._id !== postId));
        setMainPost((prev) =>
          prev
            ? { ...prev, reply_count: Math.max(0, (prev.reply_count ?? 1) - 1) }
            : prev,
        );
      }
    } catch {
      return;
    }
  };

  return (
    <div>
      <div className="thread-header">
        <button type="button" className="back-btn" onClick={() => navigate(-1)}>
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h2>Post</h2>
      </div>
      <PostCard
        key={main_post._id}
        post={main_post}
        replyCount={post_replies.length}
        onLike={(pid) => handleToggle(pid, "likes")}
        onRepost={(pid) => handleToggle(pid, "reposts")}
        onBookmark={(pid) => handleToggle(pid, "bookmarks")}
        onDelete={handleDelete}
      />
      <PostComposer
        placeholder="Post your reply"
        buttonLabel="Reply"
        onPostSubmit={handleReply}
      />
      {post_replies.map((r) => (
        <PostCard
          key={r._id}
          post={r}
          onLike={(pid) => handleToggle(pid, "likes")}
          onRepost={(pid) => handleToggle(pid, "reposts")}
          onBookmark={(pid) => handleToggle(pid, "bookmarks")}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default ThreadPage;
