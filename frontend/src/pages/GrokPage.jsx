import { useEffect, useState } from "react";
import PostComposer from "../components/PostComposer";
import { useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";
import api from "../services/api";

function GrokPage () {
    const navigate = useNavigate();
    const [aiPosts, setAiPosts] = useState([]);

    useEffect(() => {
        api.getFeed('ai')
            .then(setAiPosts)
            .catch(() => {});
    }, []);

    const handleAsk = async (text) => {
        const new_post = await api.createPost({ content: text });
        navigate('/post/' + new_post._id);
    };

    const handleToggle = async (postId, field) => {
        try {
            let updated;
            if (field === 'likes') updated = await api.toggleLike(postId);
            else if (field === 'reposts') updated = await api.toggleRepost(postId);
            else if (field === 'bookmarks') updated = await api.toggleBookmark(postId);
            if (updated) {
                setAiPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
            }
        } catch {
            return;
        }
    };

    const handleDelete = async (postId) => {
        try {
            await api.deletePost(postId);
            setAiPosts((prev) => prev.filter((p) => p._id !== postId));
        } catch {
            return;
        }
    };

    return (
        <div>
            <h1>
                Grok
            </h1>
            <PostComposer placeholder="Ask @grok, @gemini, @groq or @openrouter" onPostSubmit={handleAsk}/>
            {aiPosts.length === 0 && <p>Tag @grok, @gemini, @groq, or @openrouter in any post to ask an AI.</p>}
            {aiPosts.map((post) => (
                <PostCard
                    key={post._id}
                    post={post}
                    onLike={(id) => handleToggle(id, 'likes')}
                    onRepost={(id) => handleToggle(id, 'reposts')}
                    onBookmark={(id) => handleToggle(id, 'bookmarks')}
                    onDelete={handleDelete}
                />
            ))}
        </div>
    );
}

export default GrokPage;