import { useState } from "react";
import {useNavigate } from "react-router-dom";
import UserAvatar from "../components/UserAvatar";
import {useAuth} from '../context/AuthContext'; 

export const OnboardingPage = () => {

    const {currentUser,users, setUsers, updateCurrentUser} = useAuth();
    const navigate= useNavigate();

    const[name,setName] = useState(currentUser?.name || '');
    const[handle,setHandle] = useState(currentUser?.handle || '');
    const[bio,setBio]= useState(currentUser?.bio || '');
    const[selectedFollowIds, setSelectedFollowIds] = useState([]);
    const[error,setError] = useState('');

    const suggestions= users.filter((u)=> u._id!==currentUser._id);

    const toggleFollow = (targetId) => {
        if(selectedFollowIds.includes(targetId)) {
            setSelectedFollowIds((prev)=>prev.filter((id)=>id!==targetId));
        }
        else {
            setSelectedFollowIds((prev) => [...prev,targetId]);
        }
    }

    const handleFinish = (e) => {
        e.preventDefault();
        const normalized_handle= handle.trim().toLowerCase().replace(/^@/,'');
        if(!name.trim() || !normalized_handle ) {
            setError('Please enter a valid name and handle');
            return;
        }
        else if(users.some((u)=> u._id!== currentUser._id && u.handle.toLowerCase()===normalized_handle)) {
            setError('Sorry handle already taken');
            return;
        }
        else {
            const updatedUser= {
                ...currentUser,
                name: name.trim(),
                handle: normalized_handle,
                bio: bio.trim(),
                following: selectedFollowIds,
                onboarded: true
            };
                setUsers((prev) => prev.map((u) => selectedFollowIds.includes(u._id) && !u.followers.includes(currentUser._id) ? { ...u, followers: [...u.followers, currentUser._id] } : u));
            updateCurrentUser(updatedUser);
            navigate('/');
        }
    }

    return (
        <div className="Auth-page" style={{display: 'flex',alignItems: 'center', justifyContent: 'center',}}>
        <form onSubmit={handleFinish}>
            <label>Name</label>
            <input type='text' value={name} onChange={(e)=> setName(e.target.value)}></input>
            <label>Handle</label>
            <input type='text' value= {handle} onChange={(e)=>setHandle(e.target.value)}></input>
            <label>Bio</label>
            <textarea value= {bio} onChange={(e)=>setBio(e.target.value)}>
            </textarea>
            {error && <p className="error-text"> {error} </p>}
            {suggestions.map((u)=>
            (<div className="suggestion-row" key= {u._id}>
                <UserAvatar name= {u.name} handle= {u.handle} isAI={u.isAI}/>
                <div>
                    {u.name}
                    @{u.handle}
                </div>
                <button type='button' onClick={()=>toggleFollow(u._id)}>{selectedFollowIds.includes(u._id)? 'Following' : 'Follow'}</button>
            </div>
            )
            )}
            <button type='submit'>Continue</button>
        </form>
        </div>
    );
}

export default OnboardingPage;
