import { useState } from "react";
import { useNavigate} from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const AuthPage = () => {
    const {loginUser} = useAuth();
    const navigate = useNavigate();

    const [mode,setMode] = useState('login');
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit= async (e) => {
        e.preventDefault();
        const cleanUsername= username.trim();

        if(!cleanUsername || !password.trim()) {
            setError('Please enter both username and password');
            return;
        }

        setError('');

        if(mode==='login') {

            try {
                const user = await api.login({ username: cleanUsername, password });
                loginUser(user);
                navigate(user.onboarded ? '/' : '/onboarding');
            }
            catch (err) {
                setError(err.message);
            }
        }

        if(mode==='signup') {
            try {
                const newUser = await api.signup({ username: cleanUsername, password });
                loginUser(newUser);
                navigate('/onboarding');
            } 
            catch (err) {
                setError(err.message);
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
        <p>
        {mode==='login'? 'Not a user? ' : 'Already have an account? '}
        <span onClick={()=> {setMode(mode==='login'? 'signup': 'login'); setError(''); }} style={{color:'#1D9BF0', cursor:'pointer'}}>
        {mode==='login'? 'Sign up now': 'Log in'}
        </span>
        </p>
        </div>
    );
}

export default AuthPage;