import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import PostComposer from "../components/PostComposer";
import PostCard from "../components/PostCard";


function HomePage () {
    const {currentUser, posts, setPosts} = useAuth();
    const [activeTab,setActiveTab] = useState('foryou');

    let feedPosts = posts.filter((p)=> p.parentPostId===null);
    if(activeTab==='following') {
        const filterFeedPosts= feedPosts.filter((p)=>p.author===currentUser._id || currentUser.following.includes(p.author));
        feedPosts = filterFeedPosts;
    }
    feedPosts.sort((a,b)=> new Date(b.createdAt)- new Date(a.createdAt));

    function handleCreatePost (text) {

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

        setPosts((prev)=>[new_post, ...prev]);

    };

    function toggleArrayField(postId,field) {
        setPosts((prev)=> prev.map((p)=> {
            if(p._id!==postId)
                return p;
            else {
                const alreadyIn= p[field].includes(currentUser._id);
                const updated= alreadyIn? p[field].filter((id)=> id!==currentUser._id) : [...p[field], currentUser._id];
                return {
                    ...p,[field]: updated
                };
            }
        }))
    }

    function handleDelete(postId) {
        setPosts((prev)=> prev.filter((p)=>p._id!==postId));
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
                     padding: '14px', fontWeight: activeTab === 'foryou' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'following' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    Following
                </button>
            </div>
            <PostComposer onPostSubmit={handleCreatePost}/>
            <div>
                {feedPosts.length===0 && <p> No posts yet. Follow someone or write your own first post!!</p>}
                {feedPosts.map((post) => (<PostCard key={post._id} post={post} replyCount={posts.filter((r) => r.parentPostId === post._id).length} 
                onLike={(id) => toggleArrayField(id, 'likes')} 
                onRepost={(id) => toggleArrayField(id, 'reposts')} onBookmark={(id) => toggleArrayField(id, 'bookmarks')} 
                onDelete={handleDelete} />))}
            </div>
        </div>
    );
}

export default HomePage;