import { useContext, createContext, useState, useEffect } from "react";
import {MOCK_USERS, MOCK_POSTS, MOCK_NOTIFICATIONS} from '../data/mockData';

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
        if(currentUser) {
            localStorage.setItem('x_user',JSON.stringify(currentUser));
        }
        else {
            localStorage.removeItem('x_user');
        }
    } 
    , [currentUser])

    const loginUser = (userObj) => {
        setCurrentUser(userObj);
    }

    const logoutUser = () => {
        setCurrentUser(null);
    }

    const updateCurrentUser= (updatedUser) => {
        setCurrentUser(updatedUser);
        setUsers ((prev)=>prev.map((u) => (u._id===updatedUser._id ? updatedUser: u)));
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
    }

    return <AuthContext.Provider value = {value}> {children} </AuthContext.Provider>
}