import { useEffect, useState } from "react";
import { Link,useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UserAvatar from "./UserAvatar";
import api from "../services/api";

function LeftSidebar () {
    const {currentUser, logoutUser} = useAuth();
    const navigate= useNavigate();
    const location = useLocation();
    const profilePath = `/profile/${currentUser.handle}`;
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        api.getNotifications()
            .then((list) => setUnreadCount(list.filter((n) => !n.read).length))
            .catch(() => {});
    }, [location.pathname, currentUser._id]);

    return (
        <aside className="left-sidebar">
             <Link to="/"><i className="fa-brands fa-x-twitter"></i></Link>
            <nav>
                <Link to ="/" className={location.pathname === '/' ? 'active' : ''}> Home </Link>
                <Link to ="/explore" className={location.pathname === '/explore' ? 'active' : ''}>Explore</Link>
                <Link to ="/notifications" className={location.pathname === '/notifications' ? 'active notif-nav-link' : 'notif-nav-link'}>
                    {unreadCount > 0 && <span className="notif-bell-wrap"><i className="fa-solid fa-bell" style={{color: '#1d9bf0'}}></i></span>}
                    <span>Notifications</span>
                    {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
                </Link>
                <Link to ="/grok" className={location.pathname === '/grok' ? 'active' : ''}> Grok </Link>
                <Link to ="/bookmarks" className={location.pathname === '/bookmarks' ? 'active' : ''}> Bookmarks </Link>
                <Link to ={profilePath} className={location.pathname.toLowerCase() === profilePath.toLowerCase() ? 'active' : ''}> Profile </Link>
            </nav>
            <button type='button' style= {{backgroundColor: '#1D9BF0', color: '#FFFFFF'}} onClick={()=>navigate('/')}>Post</button>
            <div className="user-pill" style = {{marginTop:'auto'}}>
                
                <div id="iDidNotUseClaude">
                    <UserAvatar name= {currentUser.name} handle= {currentUser.handle} isAI= {currentUser.isAI}/>
                    <div className="user-pill-info">
                        <strong>{currentUser.name}</strong>
                        <span>@{currentUser.handle}</span>
                    </div>
                    <button type="button" onClick={()=> {
                        if (window.confirm('Are you sure you want to log out?')) {
                            logoutUser();
                            navigate('/auth');
                        }
                    }}>
                        Log out
                    </button>
                </div>
            </div>
        </aside>
    );
}

export default LeftSidebar;