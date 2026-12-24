const BASE_URL = 'http://localhost:8000/api';

const request= async (path,options={}) => {
    let saved_user;
    try {
        saved_user= JSON.parse(localStorage.getItem('x_user'));
    }
    catch{
        saved_user=null;
    }

    const headers = { 'Content-Type': 'application/json' };
    if (saved_user && saved_user._id) {
        headers['x-user-id'] = saved_user._id;
    }
    
    const res = await fetch(BASE_URL + path, { ...options, headers });
    const data= await res.json();

        if(!res.ok) {
            const err = new Error(data.message || 'Request failed');
            err.status = res.status;
            throw err;
        }

    return data;
}

const signup = (body) => request('/auth/signup', { method: 'POST', body: JSON.stringify(body) });
const login = (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) });
const getMe = () => request('/auth/me');

const getSuggestions = () => request('/users/suggestions');
const completeOnboarding = (body) => request('/users/onboarding', { method: 'PUT', body: JSON.stringify(body) });
const updateProfile = (body) => request('/users/profile', { method: 'PUT', body: JSON.stringify(body) });
const getProfile = (handle) => request('/users/' + encodeURIComponent(handle));
const toggleFollow = (id) => request('/users/' + id + '/follow', { method: 'POST' });

const getFeed = (tab = 'foryou') => request('/posts/feed?tab=' + encodeURIComponent(tab));
const getBookmarks = () => request('/posts/bookmarks');
const createPost = (body) => request('/posts', { method: 'POST', body: JSON.stringify(body) });
const getPostThread = (id) => request('/posts/' + id);
const deletePost = (id) => request('/posts/' + id, { method: 'DELETE' });

const toggleLike = (id) => request('/posts/' + id + '/like', { method: 'POST' });
const toggleRepost = (id) => request('/posts/' + id + '/repost', { method: 'POST' });
const toggleBookmark = (id) => request('/posts/' + id + '/bookmark', { method: 'POST' });
const createReply = (id, body) => request('/posts/' + id + '/reply', { method: 'POST', body: JSON.stringify(body) });

const searchAll = (q) => request('/search?q=' + encodeURIComponent(q));
const getTrends = () => request('/trends');
const getNotifications = () => request('/notifications');
const markNotificationsRead = () => request('/notifications/read', { method: 'POST' });

export default {signup, login, getMe, getSuggestions, completeOnboarding, updateProfile, getProfile, toggleFollow, getFeed, getBookmarks, createPost, getPostThread, deletePost, toggleLike, toggleRepost, toggleBookmark, createReply, searchAll, getTrends, getNotifications, markNotificationsRead};