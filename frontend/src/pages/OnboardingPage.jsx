import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserAvatar from "../components/UserAvatar";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import api from "../services/api";

export const OnboardingPage = () => {
  const { currentUser, updateCurrentUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.name || "");
  const [handle, setHandle] = useState(currentUser?.handle || "");
  const [bio, setBio] = useState(currentUser?.bio || "");
  const [selectedFollowIds, setSelectedFollowIds] = useState([]);
  const [error, setError] = useState("");

  const [suggestions, setSuggestions] = useState([]);
  useEffect(() => {
    api
      .getSuggestions()
      .then(setSuggestions)
      .catch(() => {});
  }, []);

  const toggleFollow = (targetId) => {
    if (selectedFollowIds.includes(targetId)) {
      setSelectedFollowIds((prev) => prev.filter((id) => id !== targetId));
    } else {
      setSelectedFollowIds((prev) => [...prev, targetId]);
    }
  };

  const handleFinish = async (e) => {
    e.preventDefault();
    const normalized_handle = handle.trim().toLowerCase().replace(/^@/, "");
    if (!name.trim() || !normalized_handle) {
      setError("Please enter a valid name and handle");
      return;
    } else if (
      suggestions.some(
        (u) => u.handle.toLowerCase() === normalized_handle,
      )
    ) {
      setError("Sorry handle already taken");
      return;
    } else {
      try {
        const updated = await api.completeOnboarding({
          name: name.trim(),
          handle: normalized_handle,
          bio: bio.trim(),
          followIds: selectedFollowIds,
        });
        updateCurrentUser(updated);
        navigate("/");
      } catch (err) {
        setError(err.message);
      }
    }
  };

  return (
    <div
      className="Auth-page"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <form onSubmit={handleFinish}>
        <i className="fa-brands fa-x-twitter" style={{ fontSize: "30px", textAlign: "center" }}></i>
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></input>
        <label>Handle</label>
        <input
          type="text"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
        ></input>
        <label>Bio</label>
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        ></textarea>
        {error && <p className="error-text"> {error} </p>}
        <h3>Follow Suggestions</h3>
        {suggestions.map((u) => (
          <div className="suggestion-row" key={u._id}>
            <UserAvatar name={u.name} handle={u.handle} isAI={u.isAI} />
            <div>
              {u.name} @{u.handle}
            </div>
            <button type="button" onClick={() => toggleFollow(u._id)}>
              {selectedFollowIds.includes(u._id) ? "Following" : "Follow"}
            </button>
          </div>
        ))}
        <button type="submit">Continue</button>
      </form>
    </div>
  );
};

export default OnboardingPage;
