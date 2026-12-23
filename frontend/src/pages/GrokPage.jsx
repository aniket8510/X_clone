import PostComposer from "../components/PostComposer";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";

function GrokPage () {
    
    const {posts, currentUser, setPosts, togglePostField, deletePost} = useAuth();
    const navigate= useNavigate();

    const handleAsk = (text) => {

        const hashTags= text.match(/#([a-zA-Z0-9_]+)/g) || [];
        const cleanedHashTags= hashTags.map((t)=>t.slice(1).toLowerCase())
        const mentions= text.match(/@([a-zA-Z0-9_]+)/g) || [];
        const cleanedMentions= mentions.map((m)=>m.slice(1).toLowerCase());

        const new_post = {
            _id: 'p_' + Date.now(),
            author: currentUser._id,
            content: text,
            parentPostId: null,
            repostOf: null,
            likes : [],
            reposts: [],
            bookmarks: [],
            views: 0,
            aiMeta: null,
            createdAt: new Date().toISOString(),
            hashtags: cleanedHashTags,
            mentions: cleanedMentions,
        };
        
        setPosts((prev)=>[new_post,...prev]);
        navigate('/post/' + new_post._id);
    } 

    return (
        <div>
            <h1>
                Grok
            </h1>
            <PostComposer placeholder="Ask @grok, @gemini, @groq or @openrouter" onPostSubmit={handleAsk}/>
            {posts.filter((p)=>p.aiMeta!==null).map((post)=>(<PostCard key={post._id} post={post} replyCount={posts.filter((r) => r.parentPostId === post._id).length} 
                onLike={(id) => togglePostField(id, 'likes')} 
                onRepost={(id) => togglePostField(id, 'reposts')} onBookmark={(id) => togglePostField(id, 'bookmarks')} 
                onDelete={deletePost} />)
            ) }
        </div>
    );
}

export default GrokPage;