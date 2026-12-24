import { useState } from "react";
import PostComposer from "../components/PostComposer";
import PostCard from "../components/PostCard";
import api from "../services/api";
import { useEffect } from "react";

function HomePage () {
    const [activeTab,setActiveTab] = useState('foryou');
    const [feedPosts, setFeedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await api.getFeed(activeTab);
      setFeedPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  load();
}, [activeTab]);

    async function handleCreatePost (text) {

       const created = await api.createPost({ content: text })

        setFeedPosts((prev) => [created, ...prev]);

    };

    async function toggleArrayField(postId,field) {
        try {
            let updated;
            if(field==='likes') updated = await api.toggleLike(postId);
            else if(field==='reposts') updated = await api.toggleRepost(postId);
            else if(field==='bookmarks') updated = await api.toggleBookmark(postId);
            if(updated) {
                setFeedPosts((prev)=> prev.map((p)=> p._id===updated._id ? updated : p));
            }
        } catch(err) {
            setError(err.message);
        }
    }

    async function handleDelete(postId) {
        try {
            await api.deletePost(postId);
            setFeedPosts((prev)=> prev.filter((p)=>p._id!==postId));
        } catch(err) {
            setError(err.message);
        }
    }

    return (
        <div>
            <div style={{display:'flex', borderBottom: ' 1px solid #EFF3F4' }}>
                <button type="button" onClick={()=>setActiveTab('foryou')}style={{ flex: 1, border: 'none', background: 'transparent',
                     padding: '14px', fontWeight: activeTab === 'foryou' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'foryou' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    For you
                </button>
                <button type= "button" onClick={()=>setActiveTab('following')}style={{ flex: 1, border: 'none', background: 'transparent',
                     padding: '14px', fontWeight: activeTab === 'following' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'following' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    Following
                </button>
            </div>
            <PostComposer onPostSubmit={handleCreatePost}/>
            {error && <p className="error-text">{error}</p>}
            {loading && <p>Loading...</p>}
            <div>
                {!loading && feedPosts.length===0 && <p className="empty-feed">No posts yet. Follow someone or write your own first post.</p>}
                {feedPosts.map((post) => (<PostCard key={post._id} post={post} 
                onLike={(id) => toggleArrayField(id, 'likes')} 
                onRepost={(id) => toggleArrayField(id, 'reposts')} onBookmark={(id) => toggleArrayField(id, 'bookmarks')} 
                onDelete={handleDelete} />))}
            </div>
        </div>
    );
}

export default HomePage;