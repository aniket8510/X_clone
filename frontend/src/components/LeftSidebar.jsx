import { Link,useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UserAvatar from "./UserAvatar";

function LeftSidebar () {
    const {currentUser, logoutUser} = useAuth();
    const navigate= useNavigate();
    const location = useLocation();

    return (
        <>
        <aside className="left-sidebar">
             <Link to="/"><i className="fa-brands fa-x-twitter"></i></Link>
            <nav>
                <Link to ="/"> Home </Link>
                <Link to ="/explore">Explore</Link>
                <Link to ="/notifications">Notifications </Link>
                <Link to ="/grok"> Grok </Link>
                <Link to ="/bookmarks"> Bookmarks </Link>
                <Link to ={`/profile/${currentUser.handle}`}> Profile </Link>
            </nav>
            <button type='button' style= {{backgroundColor: '#1D9BF0', color: '#FFFFFF'}} onClick={()=>navigate('/')}>Post</button>
            <div className="user-pill" style = {{marginTop:'auto'}}>
                
                <div id="iDidNotUseClaude">
                    <UserAvatar name= {currentUser.name} handle= {currentUser.handle} isAI= {currentUser.isAI}/>
                    {currentUser.name}
                    @{currentUser.handle}
                    <button type="button" onClick={()=>{logoutUser(); navigate('/auth')}}>
                        Log out
                    </button>
                </div>
            </div>
        </aside>
        </>
    );
}

export default LeftSidebar;