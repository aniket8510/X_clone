import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {MOCK_TRENDS, MOCK_NEWS} from '../data/mockData';

function RightSidebar() {
    const navigate= useNavigate();
    const[query,setQuery] = useState('');

    function handleSearch(e) {
        e.preventDefault();

        if(!query.trim()) {
            return;
        }
        navigate('/explore?q=' + encodeURIComponent(query.trim()));
    }

    return (
        <aside className="right-sidebar">
            <form onSubmit={handleSearch}>
                <input type="text" placeholder="Search" value= {query} onChange={(e)=>setQuery(e.target.value)}/>
            </form>
            <div className="news">
                {MOCK_NEWS.map((item)=> (
                    <div key= {item._id} className="news-item">
                        <strong> {item.title} </strong> <p>{item.subtitle}</p>
                    </div>
                )
                )}
            </div>
            <div className= "trends">
                {MOCK_TRENDS.map((trend)=> (
                    <div key= {trend.tag} className="trend-item" onClick={()=>navigate('/explore?q='+encodeURIComponent(trend.tag))}>
                    <span> {trend.category} </span>
                    <strong> {trend.tag} </strong>
                    <span> {trend.count} posts</span>
                    </div>
                ))}
            </div>
        </aside>
    ); 
}

export default RightSidebar;