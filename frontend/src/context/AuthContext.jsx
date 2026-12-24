import { useContext, createContext, useState, useEffect } from "react";
import {MOCK_USERS, MOCK_POSTS, MOCK_NOTIFICATIONS} from '../data/mockData';
import api from '../services/api';

const AuthContext= createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider =  ({children}) => {
    const [users,setUsers] = useState(MOCK_USERS);
    const [posts,setPosts] = useState(MOCK_POSTS);
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
    const [currentUser,setCurrentUser] = useState( ()=> {
        try {
            const saved = localStorage.getItem('x_user');
            return ( saved? JSON.parse(saved) : null ) ;
        }
        catch {
            return null;
        }
    }
    
);

    useEffect(()=> {
        if(!localStorage.getItem('x_user')) return;
        api.getMe()
            .then((u)=> {
                localStorage.setItem('x_user',JSON.stringify(u));
                setCurrentUser(u);
            })
            .catch((err)=> {
                if(err.status===401) {
                    localStorage.removeItem('x_user');
                    setCurrentUser(null);
                }
            });
    }, [])

    useEffect(()=> {
        if(currentUser) {
            localStorage.setItem('x_user',JSON.stringify(currentUser));
        }
        else {
            localStorage.removeItem('x_user');
        }
    } 
    , [currentUser])

    const loginUser = (userObj) => {
        localStorage.setItem('x_user',JSON.stringify(userObj));
        setCurrentUser(userObj);
    }

    const logoutUser = () => {
        localStorage.removeItem('x_user');
        setCurrentUser(null);
    }

    const updateCurrentUser= (updatedUser) => {
        localStorage.setItem('x_user',JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        setUsers ((prev)=>prev.map((u) => (u._id===updatedUser._id ? updatedUser: u)));
    }

    function togglePostField(postId, field) {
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

    function deletePost(postId) {
        setPosts((prev)=>prev.filter((p)=>p._id!==postId));
    }

    const value= {
        currentUser,
        users,
        setUsers,
        posts,
        setPosts,
        notifications,
        setNotifications,
        loginUser,
        logoutUser,
        updateCurrentUser,
        deletePost,
        togglePostField,
    }

    return <AuthContext.Provider value = {value}> {children} </AuthContext.Provider>
}