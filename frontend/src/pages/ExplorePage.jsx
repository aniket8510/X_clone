import { useAuth } from "../context/AuthContext";
import PostCard from "../components/PostCard";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { MOCK_TRENDS } from "../data/mockData";
import UserAvatar from "../components/UserAvatar";

function ExplorePage() {
  const { posts, users, togglePostField, deletePost } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const q = searchParams.get("q") || "";

  const [query, setQuery] = useState(q);
  const [prevQ, setprevQ] = useState(q);

  if (q !== prevQ) {
    setprevQ(q);
    setQuery(q);
  }

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const clean = q.trim().toLowerCase().replace(/^[@#]/, "");
  const matchedUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(clean) ||
      u.handle.toLowerCase().includes(clean) ||
      u.bio.toLowerCase().includes(clean),
  );
  const matchedPosts = posts.filter(
    (p) =>
      p.content.toLowerCase().includes(clean) || p.hashtags.includes(clean),
  );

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
          {MOCK_TRENDS.map((trend) => (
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
                  onClick={() => navigate("/profile/" + u.handle)}
                >
                  <UserAvatar name={u.name} handle={u.handle} isAI={u.isAI} />
                  {u.name}@{u.handle}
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
                  replyCount={
                    posts.filter((r) => r.parentPostId === post._id).length
                  }
                  onLike={(id) => togglePostField(id, "likes")}
                  onRepost={(id) => togglePostField(id, "reposts")}
                  onBookmark={(id) => togglePostField(id, "bookmarks")}
                  onDelete={deletePost}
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
