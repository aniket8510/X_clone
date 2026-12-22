import { useState } from "react";
import { useNavigate} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
    const {users, setUsers, loginUser} = useAuth();
    const navigate = useNavigate();

    const [mode,setMode] = useState('login');
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit= (e) => {
        e.preventDefault();
        const cleanUsername= username.trim();

        if(!cleanUsername || !password.trim()) {
            setError('Please enter both username and password');
            return;
        }

        setError('');

        if(mode==='login') {

            const user_find= users.find((u)=> (u.username.toLowerCase()===cleanUsername.toLowerCase() || u.handle.toLowerCase()===cleanUsername.toLowerCase()) && u.password===password);
            
            if(!user_find) {
                setError('Invalid Username or Password');
                return ;
            }
            else {
                loginUser(user_find);
                navigate(user_find.onboarded? '/' : '/onboarding');
            }
        }

        else if(mode==='signup') {
            const does_user_exist = users.some((u)=> u.username.toLowerCase()===cleanUsername.toLowerCase());

            if(does_user_exist) {
                setError('Username already taken');
                return;
            }
            else {
                const newUser= {_id: 'u_' + Date.now(), username: cleanUsername, password, handle: cleanUsername.toLowerCase(), name: '', bio: '', followers: [], following: [], onboarded: false, isAI: false, createdAt: new Date().toISOString()};
                setUsers((prev)=> [...prev,newUser]);
                loginUser(newUser);
                navigate('/onboarding');
            }
        }
    }

    return (
        <div className="auth-card">
        <i className="fa-brands fa-x-twitter"></i>
        <h1>{mode==='login'? 'Log In to your Account':'Sign Up for X' }</h1>
        {error && <p className="error-text"> {error} </p>}
        <form onSubmit={handleSubmit}>
            <label>Username</label>
            <input type="text" value= {username} onChange={(e)=>setUsername(e.target.value)}></input>
            <label> Password</label>
            <input type= "password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <button type ="submit">
        {mode==='login'? 'Log In':'Sign Up'}
        </button>
        </form>
        <button type="button" onClick={()=> {setMode(mode==='login'? 'signup': 'login'); setError(''); }}>
        {mode==='login'? 'Sign Up': 'Log In'}
        </button>
        </div>
    );
}

export default AuthPage;