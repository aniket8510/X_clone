import PostCard from "../components/PostCard";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import UserAvatar from "../components/UserAvatar";
import api from "../services/api";

function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const q = searchParams.get("q") || "";

  const [query, setQuery] = useState(q);
  const [prevQ, setprevQ] = useState(q);
  const [trends, setTrends] = useState([]);
  const [matchedUsers, setMatchedUsers] = useState([]);
  const [matchedPosts, setMatchedPosts] = useState([]);

  if (q !== prevQ) {
    setprevQ(q);
    setQuery(q);
    if (!q.trim().toLowerCase().replace(/^[@#]/, "")) {
      setMatchedUsers([]);
      setMatchedPosts([]);
    }
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const clean = q.trim().toLowerCase().replace(/^[@#]/, "");

  useEffect(() => {
    api.getTrends().then((d) => setTrends(d.trends)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!clean) {
      return;
    }
    api.searchAll(q)
      .then((d) => {
        setMatchedUsers(d.users);
        setMatchedPosts(d.posts);
      })
      .catch(() => {});
  }, [q, clean]);

  const handleToggle = async (postId, field) => {
    try {
      let updated;
      if (field === "likes") updated = await api.toggleLike(postId);
      else if (field === "reposts") updated = await api.toggleRepost(postId);
      else if (field === "bookmarks") updated = await api.toggleBookmark(postId);
      if (updated) {
        setMatchedPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      }
    } catch {
      return;
    }
  };

  const handleDelete = async (postId) => {
    try {
      await api.deletePost(postId);
      setMatchedPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch {
      return;
    }
  };

  if (!clean) {
    return (
      <>
        <div>
          <h2>Explore</h2>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search users or posts"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          {trends.map((trend) => (
            <div
              key={trend.tag}
              onClick={() => setSearchParams({ q: trend.tag })} id="trends">
            
              <span>{trend.category}  </span>
              <strong>{trend.tag}   </strong>
              <span>{trend.count}  posts</span>
            </div>
          ))}
        </div>
      </>
    );
  } else {
    return (
      <>
        <div>
          <h2>Explore</h2>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search users or posts"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
          {matchedUsers.length === 0 && matchedPosts.length === 0 && (
            <p>No results for "{q}"</p>
          )}
          {matchedUsers.length > 0 && (
            <div>
              <h3>People</h3>
              {matchedUsers.map((u) => (
                <div
                  key={u._id}
                  className="explore-user-row"
                  onClick={() => navigate("/profile/" + u.handle)}
                >
                  <UserAvatar name={u.name} handle={u.handle} isAI={u.isAI} />
                  <div className="explore-user-info">
                    <strong>{u.name}</strong>
                    <span>@{u.handle}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {matchedPosts.length > 0 && (
            <div>
              <h3>Posts</h3>
              {matchedPosts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onLike={(id) => handleToggle(id, "likes")}
                  onRepost={(id) => handleToggle(id, "reposts")}
                  onBookmark={(id) => handleToggle(id, "bookmarks")}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </>
    );
  }
}

export default ExplorePage;
