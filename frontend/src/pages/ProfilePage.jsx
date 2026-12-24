import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UserAvatar from "../components/UserAvatar";
import PostCard from "../components/PostCard";
import api from "../services/api";

function ProfilePage() {

    const{handle} = useParams();
    const {currentUser,updateCurrentUser} = useAuth();

    const [activeTab,setActiveTab] = useState('posts');
    const [editing,setEditing] = useState(false);
    const [editname,setEditName] = useState('');
    const [editbio,setEditBio] = useState('');
    const [profile_user, setProfileUser] = useState(null);
    const [user_posts, setUserPosts] = useState([]);
    const [user_replies, setUserReplies] = useState([]);
    const [user_likes, setUserLikes] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadProfile = () => {
        api.getProfile(handle)
            .then((d) => {
                setProfileUser(d.user);
                setUserPosts(d.posts);
                setUserReplies(d.replies);
                setUserLikes(d.likes);
            })
            .catch(() => setProfileUser(null));
    };

    useEffect(() => {
        async function fetchProfile() {
            setLoading(true);
            try {
                const d = await api.getProfile(handle);
                setProfileUser(d.user);
                setUserPosts(d.posts);
                setUserReplies(d.replies);
                setUserLikes(d.likes);
            } catch {
                setProfileUser(null);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [handle]);

    if(loading) {
        return <p>Loading...</p>;
    }

    if(!profile_user) {
        return <p> User not Found</p>
    }

    const is_own= profile_user._id===currentUser?._id;
    const is_following = (currentUser?.following || []).includes(profile_user._id);

    const handleToggleFollow = async () => {
        try {
            const d = await api.toggleFollow(profile_user._id);
            updateCurrentUser(d.user);
            setProfileUser(d.target);
        } catch {
            return;
        }
    }
    
    const handleSaveProfile = async (e) => {
        e.preventDefault();

        if(!editname.trim()) {
            return;
        }

        if(!window.confirm('Are you sure you want to update your profile?')) {
            return;
        }

        try {
            const updated = await api.updateProfile({ name: editname.trim(), bio: editbio.trim() });
            updateCurrentUser(updated);
            setProfileUser(updated);
            setEditing(false);
            loadProfile();
        } catch {
            return;
        }
    }

    const handleTogglePost = async (postId, field) => {
        try {
            let updated;
            if (field === 'likes') updated = await api.toggleLike(postId);
            else if (field === 'reposts') updated = await api.toggleRepost(postId);
            else if (field === 'bookmarks') updated = await api.toggleBookmark(postId);
            if (!updated) return;
            loadProfile();
        } catch {
            return;
        }
    };

    const handleDeletePost = async (postId) => {
        try {
            await api.deletePost(postId);
            loadProfile();
        } catch {
            return;
        }
    };

    let shown_posts = user_posts;

    if(activeTab==='replies')
        shown_posts= user_replies;
    else if(activeTab==='likes') 
        shown_posts= user_likes;

    return (
        <div>
        <div className="profile-banner"></div>
        <div className="profile-top-row">
            <div className="profile-avatar-wrap">
                <UserAvatar size={88} name={profile_user.name} handle={profile_user.handle} isAI={profile_user.isAI} />
            </div>
            {is_own && <button type="button" className="profile-action-btn" onClick={() => { setEditName(profile_user.name); 
                setEditBio(profile_user.bio); 
                setEditing(true); }}>Edit Profile
            </button>}
            {!is_own && <button type="button" className={is_following ? "profile-action-btn" : "profile-follow-btn"} onClick={handleToggleFollow}>{is_following ? 'Following' : 'Follow'}</button>}
        </div>
        <div className="profile-info">
            <strong className="profile-name">{profile_user.name}</strong>
            <span className="profile-handle">@{profile_user.handle}</span>
            {profile_user.bio && <p className="profile-bio">{profile_user.bio}</p>}
            <span className="profile-joined">Joined {new Date(profile_user.createdAt).toLocaleDateString()}</span>
            <div className="profile-stats">
                <span><strong>{profile_user.following.length}</strong> Following</span>
                <span><strong>{profile_user.followers.length}</strong> Followers</span>
            </div>
        </div>
            {editing && (<form onSubmit={handleSaveProfile}>
                <input type="text" value={editname} onChange={(e)=>setEditName(e.target.value)} placeholder="Display name"/>
                <textarea value={editbio} onChange={(e)=>setEditBio(e.target.value)} placeholder="Bio"/>
                <button type = "submit">Submit</button>
                <button type = "button" onClick={()=> setEditing(false)}>Cancel</button>
            </form>)}
             <div style={{display:'flex', borderBottom: ' 1px solid #EFF3F4' }}>
                <button type= "button" onClick={()=>setActiveTab('posts')}style={{ flex: 1, border: 'none', background: 'transparent',
                     padding: '14px', fontWeight: activeTab === 'posts' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'posts' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    Posts
                </button>
                <button type= "button" onClick={()=>setActiveTab('replies')}style={{ flex: 1, border: 'none', background: 'transparent',
                     padding: '14px', fontWeight: activeTab === 'replies' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'replies' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    Replies
                </button>
                <button type= "button" onClick={()=>setActiveTab('likes')}style={{ flex: 1, border: 'none', background: 'transparent',
                     padding: '14px', fontWeight: activeTab === 'likes' ? 'bold' : 'normal', 
                     borderBottom: activeTab === 'likes' ? '3px solid #1D9BF0' : '3px solid transparent' }}>
                    Likes
                </button>
                </div>
                {shown_posts.length === 0 && <p>Nothing here yet.</p>} 
                {shown_posts.map((post) => 
                    (<PostCard key={post._id} post={post} onLike={(id) => 
                    handleTogglePost(id, 'likes')} onRepost={(id) => handleTogglePost(id, 'reposts')} onBookmark={(id) => handleTogglePost(id, 'bookmarks')} 
                    onDelete={handleDeletePost} />))}
        </div>
    );
}

export default ProfilePage;