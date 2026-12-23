import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import PostCard from "../components/PostCard";
import PostComposer from "../components/PostComposer";

function ThreadPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, setPosts, currentUser, togglePostField, deletePost } =
    useAuth();

  useEffect(() => {
    setPosts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, views: p.views + 1 } : p)),
    );
  }, [id, setPosts]);

  const main_post = posts.find((p) => p._id === id);

  if (!main_post) {
    return <p> Post not Found</p>;
  }

  const post_replies = posts
    .filter((p) => p.parentPostId === id)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const handleReply = (text) => {
    const hashTags = text.match(/#([a-zA-Z0-9_]+)/g) || [];
    const cleanedHashTags = hashTags.map((t) => t.slice(1).toLowerCase());
    const mentions = text.match(/@([a-zA-Z0-9_]+)/g) || [];
    const cleanedMentions = mentions.map((m) => m.slice(1).toLowerCase());

    const new_reply = {
      _id: "p_" + Date.now(),
      author: currentUser._id,
      content: text,
      parentPostId: id,
      repostOf: null,
      likes: [],
      reposts: [],
      bookmarks: [],
      views: 0,
      aiMeta: null,
      createdAt: new Date().toISOString(),
      hashtags: cleanedHashTags,
      mentions: cleanedMentions,
    };

    setPosts((prev) => [...prev, new_reply]);
  };

  return (
    <div>
      <button type="button" onClick={() => navigate(-1)}>
        Back
      </button>
      <PostCard
        key={main_post._id}
        post={main_post}
        replyCount={post_replies.length}
        onLike={(id) => togglePostField(id, "likes")}
        onRepost={(id) => togglePostField(id, "reposts")}
        onBookmark={(id) => togglePostField(id, "bookmarks")}
        onDelete={deletePost}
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
          replyCount={posts.filter((r_) => r_.parentPostId === r_._id).length}
          onLike={(id) => togglePostField(id, "likes")}
          onRepost={(id) => togglePostField(id, "reposts")}
          onBookmark={(id) => togglePostField(id, "bookmarks")}
          onDelete={deletePost}
        />
      ))}
    </div>
  );
}

export default ThreadPage;
