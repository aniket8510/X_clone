import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UserAvatar from "./UserAvatar";

const PostCard = ({
  post,
  onLike,
  onRepost,
  onBookmark,
  onDelete,
  replyCount = 0,
}) => {
  const { users, currentUser } = useAuth();
  const navigate = useNavigate();
  let author = post.author;
  if (typeof author === "string") {
    author = users.find((u) => u._id === post.author);
  }

  if (!author) {
    return null;
  }

  const renderContent = (text) => {
    return text.split(/(\s+)/).map((item, index) => {
      if (item.startsWith("@") && item.length > 1) {
        const clean = item
          .slice(1)
          .replace(/[^a-zA-Z0-9_]/g, "")
          .toLowerCase();
        if (!clean) return item;
        return (
          <Link
            key={index}
            to={"/profile/" + clean}
            style={{ color: "#1D9BF0" }}
            onClick={(e) => e.stopPropagation()}
          >
            {item}
          </Link>
        );
      } else if (item.startsWith("#") && item.length > 1) {
        const cleanTag = item
          .slice(1)
          .replace(/[^a-zA-Z0-9_]/g, "")
          .toLowerCase();
        if (!cleanTag) return item;
        return (
          <Link
            key={index}
            to={"/explore?q=" + encodeURIComponent("#" + cleanTag)}
            style={{ color: "#1D9BF0" }}
            onClick={(e) => e.stopPropagation()}
          >
            {item}
          </Link>
        );
      } else {
        return item;
      }
    });
  };

  return (
    <article
      className="post-card"
      onClick={() => navigate("/post/" + post._id)}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <UserAvatar
          name={author.name}
          handle={author.handle}
          isAI={author.isAI}
        />
        <Link
          to={"/profile/" + author.handle}
          onClick={(e) => e.stopPropagation()}
        >
          <strong>{author.name}</strong> @{author.handle}
        </Link>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        {post.aiMeta && (
          <span>
            {post.aiMeta.provider} · {post.aiMeta.model}
          </span>
        )}
        {currentUser && author._id === currentUser._id && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (window.confirm("Are you sure you want to delete this post?")) {
                onDelete(post._id);
              }
            }}
          >
            Delete
          </button>
        )}
      </div>
      <p>{renderContent(post.content)}</p>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>Reply {post.reply_count !== undefined ? post.reply_count : replyCount}</span>
        {post.reposts.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRepost(post._id);
            }}
            style={{ color: "#00BA7C" }}
          >
            Repost {post.reposts.length}
          </button>
        )}
        {!post.reposts.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRepost(post._id);
            }}
          >
            Repost {post.reposts.length}
          </button>
        )}
        {post.likes.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLike(post._id);
            }}
            style={{ color: "#F91880" }}
          >
            Like {post.likes.length}
          </button>
        )}
        {!post.likes.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLike(post._id);
            }}
          >
            Like {post.likes.length}
          </button>
        )}
        <span>Views {post.views}</span>
        {post.bookmarks.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBookmark(post._id);
            }}
            style={{ color: "#1D9BF0" }}
          >
            Saved
          </button>
        )}
        {!post.bookmarks.includes(currentUser?._id) && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBookmark(post._id);
            }}
          >
            Save
          </button>
        )}
      </div>
    </article>
  );
};

export default PostCard;
