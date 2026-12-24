import { useEffect, useState } from "react";
import UserAvatar from "../components/UserAvatar";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function NotificationsPage() {
    const navigate = useNavigate();
    const [filtered_notifications, setNotifications] = useState([]);

    useEffect(() => {
        api.getNotifications()
            .then((list) => {
                setNotifications(list);
                if (list.some((n) => !n.read)) {
                    api.markNotificationsRead().catch(() => {});
                }
            })
            .catch(() => {});
    }, []);

    function getMessage(type) {
        if(type ==='like') {
             return 'liked your post';
        }
        else if(type==='repost') {
            return 'reposted your post';
        }
        else if(type==='follow') {
            return 'followed you';
        }
        else if(type==='reply') {
            return 'replied to your post';
        }
        else if(type==='grok') {
            return 'replied in your thread';
        }
        else if(type==='mention') {
            return 'mentioned you in a post';
        }
    }

    function getIcon(type) {
        if(type === 'like') return <i className="fa-solid fa-heart" style={{color: '#f91880'}}></i>;
        if(type === 'repost') return <i className="fa-solid fa-retweet" style={{color: '#00ba7c'}}></i>;
        if(type === 'follow') return <i className="fa-solid fa-user" style={{color: '#1d9bf0'}}></i>;
        if(type === 'reply') return <i className="fa-solid fa-comment" style={{color: '#1d9bf0'}}></i>;
        if(type === 'grok') return <i className="fa-solid fa-bolt" style={{color: '#0f1419'}}></i>;
        if(type === 'mention') return <i className="fa-solid fa-at" style={{color: '#1d9bf0'}}></i>;
        return null;
    }

    if(filtered_notifications.length===0) {
        return (
            <div>
                <h2>
                    Notifications
                </h2>
                <p>
                    No notifications yet
                </p>
            </div>
        );
    }

    else {     
        return (<div id="notify"> <h2>Notifications</h2> {
         filtered_notifications.map((n)=> {
            const actor = n.actor;

            if(!actor) {
                return null;
            }

            else {
                return (<div key={n._id} className={n.read ? 'notif-row' : 'notif-row notif-unread'} onClick={()=> {
                    navigate(n.post? '/post/'+n.post: '/profile/'+actor.handle)}}>
                    <div className="notif-icon">{getIcon(n.type)}</div>
                    <div className="notif-content">
                        <UserAvatar size={36} name= {actor.name} handle= {actor.handle} isAI= {actor.isAI}/>
                        <div className="notif-text">
                            <strong>{actor.name}</strong> {getMessage(n.type)}
                        </div>
                        <span className="notif-date">{new Date(n.createdAt).toLocaleDateString()}</span>
                    </div>
         </div>);
            }
    })} </div>
);
    }
}

export default NotificationsPage;