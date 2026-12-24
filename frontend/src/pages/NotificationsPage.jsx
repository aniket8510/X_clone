import { useEffect, useState } from "react";
import UserAvatar from "../components/UserAvatar";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function NotificationsPage() {
    const navigate = useNavigate();
    const [filtered_notifications, setNotifications] = useState([]);

    useEffect(() => {
        api.getNotifications().then(setNotifications).catch(() => {});
    }, []);

    function getMessage(type) {
        if(type ==='like') {
             return <p>Liked your post</p>;
        }
        else if(type==='repost') {
            return <p>Reposted your post</p>;
        }
        else if(type==='follow') {
            return <p>Followed you</p>;
        }
        else if(type==='reply') {
            return <p>Replied to your post</p>;
        }
        else if(type==='grok') {
            return <p>Replied in your thread</p>;
        }        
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
                return (<div key={n._id} onClick={()=> {
                    navigate(n.post? '/post/'+n.post: '/profile/'+actor.handle)}}>
                    <div>
                    <UserAvatar name= {actor.name} handle= {actor.handle} isAI= {actor.isAI}/>
                    <strong> {actor.name} </strong>
                    {getMessage(n.type)}
                    {new Date(n.createdAt).toLocaleDateString()}
                    </div>
         </div>);
            }
    })} </div>
);
    }
}

export default NotificationsPage;