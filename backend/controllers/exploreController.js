const{users,posts,notifications,news,toSafeUser} = require('../data/store');

function search(req,res) {
    const clean= (req.query.q || '').trim().toLowerCase().replace(/^[@#]/,'');

    if(!clean) {
        return res.json({users:[],posts:[]});
    }

    const matched_users= users.filter((u)=>u.name.toLowerCase().includes(clean) || u.handle.toLowerCase().includes(clean) || u.bio.toLowerCase().includes(clean)).map(toSafeUser);
    const matched_posts = posts.filter((p)=> p.content.toLowerCase().includes(clean) || p.hashtags.includes(clean)).map((p)=> {
        const author = users.find((u)=>u._id===p.author);
        const reply_count= posts.filter((r)=>r.parentPostId===p._id).length;

        return {...p,author:author?toSafeUser(author):null,reply_count};
    });

    return res.json({users:matched_users,posts:matched_posts});
}

function getTrends(req,res) {
    const counts= {};

    for(const p of posts) {
        for(const tag of p.hashtags) {
            counts[tag]=(counts[tag]||0) +1;
        }
    }

    const trends= Object.entries(counts).map(([tag, count]) => ({ tag: '#' + tag, category: 'Trending', count })).sort((a, b) => b.count - a.count).slice(0, 8);

    return res.json({trends,news});
}

function getNotifications(req,res) {
    const filter_notif= notifications.filter((n)=>n.recipient===req.currentUser._id);
    
    filter_notif.sort((a,b)=>new Date(b.createdAt)- new Date(a.createdAt));

    return res.json(filter_notif.map((n)=> {
        const actor= users.find((u)=>u._id===n.actor);
        return {...n,actor: actor?toSafeUser(actor):null};
    }));
}

function markNotificationsRead(req,res) {
    for(const n of notifications) {
        if(n.recipient===req.currentUser._id) {
            n.read=true;
        }
    }
    return res.json({updated:true});
}

module.exports= {search,getTrends,getNotifications,markNotificationsRead};