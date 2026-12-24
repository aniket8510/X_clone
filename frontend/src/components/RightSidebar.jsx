import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function RightSidebar() {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [trends, setTrends] = useState([]);
    const [news, setNews] = useState([]);

    useEffect(() => {
        api.getTrends()
            .then((d) => {
                setTrends(d.trends);
                setNews(d.news);
            })
            .catch(() => {});
    }, []);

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
                {news.map((item)=> (
                    <div key= {item._id} className="news-item">
                        <strong> {item.title} </strong> <p>{item.subtitle}</p>
                    </div>
                )
                )}
            </div>
            <div className= "trends">
                {trends.map((trend)=> (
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