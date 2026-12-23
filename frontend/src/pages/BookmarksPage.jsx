import PostCard from "../components/PostCard";
import { useAuth } from "../context/AuthContext";

function BookmarksPage () {
    const{posts,currentUser,togglePostField,deletePost} = useAuth();

    const filtered_posts= posts.filter((p)=> p.bookmarks.includes(currentUser._id));

    if(filtered_posts.length===0) {
        return <p> No bookmarked pages yet</p> ;
    }
    else {
        return (
            <div>
                <h2>Bookmarks</h2>
                {filtered_posts.map((p) => (<PostCard key={p._id} post={p} replyCount={posts.filter((r) => r.parentPostId === p._id).length} 
                onLike={(id) => togglePostField(id, 'likes')} onRepost={(id) => togglePostField(id, 'reposts')} 
                onBookmark={(id) => togglePostField(id, 'bookmarks')} onDelete={deletePost} />))}
            </div>
        );
    }

}

export default BookmarksPage;
