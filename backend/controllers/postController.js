const { users, posts, notifications, makeId, extractTags, toSafeUser } = require('../data/store');

function formatPost(p) {
    const author = users.find((u)=>u._id===p.author);
    const reply_count= posts.filter((r)=>r.parentPostId===p._id).length;

    return {...p,author: author? toSafeUser(author): null, reply_count};
}

function toggleField(req,res,field,notifType) {
    const found_post= posts.find((p)=>p._id===req.params.id);

    if(!found_post) {
        return res.status(404).json({message:'Post not found'});
    }

    const already= found_post[field].includes(req.currentUser._id);

        if(already) {
            found_post[field]=found_post[field].filter((id)=>id!==req.currentUser._id);
        }

        else {
            found_post[field].push(req.currentUser._id);

            if(notifType!==null && found_post.author!==req.currentUser._id) {
                notifications.push({ 
                    _id: makeId('notif'), recipient: found_post.author, actor: req.currentUser._id, type: notifType,
                    post: found_post._id, read: false, createdAt: new Date().toISOString() });
            }
        }

        return res.json(formatPost(found_post)); 
}

function getFeed(req,res) {
    
    let list= posts.filter((p)=>p.parentPostId===null);

    if(req.query.tab==='ai') {
        list= posts.filter((p)=> {
            const author = users.find((u)=>u._id===p.author);
            return p.aiMeta!==null || Boolean(author && author.isAI);
        });
    }
    else if(req.query.tab==='following') {
        list= list.filter((p)=> {
            const byFollowed = p.author===req.currentUser._id || req.currentUser.following.includes(p.author);
            const repostedByFollowed = p.reposts.some((id)=>id===req.currentUser._id || req.currentUser.following.includes(id));
            return byFollowed || repostedByFollowed;
        });
    }

        list.sort((a,b)=> new Date(b.createdAt)- new Date(a.createdAt));

    return res.json(list.map(formatPost));
}

function getBookmarks(req,res) {
    const filter_posts = posts.filter((p)=>p.bookmarks.includes(req.currentUser._id));
    filter_posts.sort((a,b)=> new Date(b.createdAt)- new Date(a.createdAt));

        return res.json(filter_posts.map(formatPost));
}

function createPost(req,res) {
    const content= (req.body?.content || '').trim();

        if(!content) {
           return res.status(400).json({message:'Post cannot be empty'});
        }

        if(content.length>280) {
            return res.status(400).json({message:'Max 280 characters'});
        }

        const{hashtags, mentions} = extractTags(content);

        const new_post = {
            _id: makeId('p'), author: req.currentUser._id, content, parentPostId: null, repostOf: null,
            likes: [], reposts: [], bookmarks: [], views: 0, hashtags, mentions, aiMeta: null, createdAt: new Date().toISOString()
        };

            posts.push(new_post);

        const notified = [];
        for(const mention of mentions) {
            const mentioned_user = users.find((u)=>u.handle.toLowerCase()===mention);
            if(mentioned_user && mentioned_user._id!==req.currentUser._id && !notified.includes(mentioned_user._id)) {
                notified.push(mentioned_user._id);
                notifications.push({_id: makeId('notif'), recipient: mentioned_user._id, actor: req.currentUser._id, type: 'mention', post: new_post._id, read: false, createdAt: new Date().toISOString()});
            }
        }

        return res.status(201).json(formatPost(new_post));
}

function getPostThread(req,res) {
    const post= posts.find((p)=>p._id===req.params.id);

    if(!post) {
        return res.status(404).json({message:'Post not found'});
    }

    post.views= post.views+1;

    const post_replies= posts.filter((p)=>p.parentPostId===post._id);
        post_replies.sort((a,b)=>new Date(a.createdAt)- new Date(b.createdAt));

    return res.json({post:formatPost(post),replies:post_replies.map(formatPost)});
}

function deletePost (req,res) {
    const index= posts.findIndex((p)=>p._id===req.params.id);

    if(index===-1) {
        return res.status(404).json({message:'Post not Found'});
    }

    if(posts[index].author!==req.currentUser._id) {
        return res.status(403).json({message:'You can only delete your own post'});
    }

    posts.splice(index,1);

    return res.json({deleted:true});

}

function toggleLike(req,res) {
    return toggleField(req,res,'likes','like');
}

function toggleRepost(req,res) {
    return toggleField(req,res,'reposts','repost');
}

function toggleBookmark(req,res) {
    return toggleField(req,res,'bookmarks',null);
}

function createReply(req,res) {
    const parent= posts.find((p)=>p._id===req.params.id);

    if(!parent) {
        return res.status(404).json({message:'Post not Found'});
    }

    const content= (req.body?.content || '').trim();

        if(!content) {
           return res.status(400).json({message:'Post cannot be empty'});
        }

        if(content.length>280) {
            return res.status(400).json({message:'Max 280 characters'});
        }

        const{hashtags, mentions} = extractTags(content);

        const new_post = {
            _id: makeId('p'), author: req.currentUser._id, content, parentPostId: parent._id, repostOf: null,
            likes: [], reposts: [], bookmarks: [], views: 0, hashtags, mentions, aiMeta: null, createdAt: new Date().toISOString()
        };

            posts.push(new_post);

        if(parent.author!==req.currentUser._id) {
            notifications.push({_id: makeId('notif'), recipient: parent.author, actor: req.currentUser._id, type: 'reply', post: new_post._id, read: false, createdAt: new Date().toISOString()});
        }    

        const notified = [];
        for(const mention of mentions) {
            const mentioned_user = users.find((u)=>u.handle.toLowerCase()===mention);
            if(mentioned_user && mentioned_user._id!==req.currentUser._id && mentioned_user._id!==parent.author && !notified.includes(mentioned_user._id)) {
                notified.push(mentioned_user._id);
                notifications.push({_id: makeId('notif'), recipient: mentioned_user._id, actor: req.currentUser._id, type: 'mention', post: new_post._id, read: false, createdAt: new Date().toISOString()});
            }
        }
    
        return res.status(201).json(formatPost(new_post));
}

module.exports = { getFeed, getBookmarks, createPost, getPostThread, deletePost, toggleLike, toggleRepost, toggleBookmark, createReply,};