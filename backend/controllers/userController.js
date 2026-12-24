const {users,posts,notifications,makeId,toSafeUser}= require('../data/store');

function getSuggestions(req,res) {
    return res.json(users.filter((u)=>u._id!==req.currentUser._id).map(toSafeUser));
}

function completeOnboarding(req,res) {
   const {name,handle,bio='',followIds= []} = req.body || {};
   const clean_handle= (handle|| '').trim().toLowerCase().replace(/^@/,'');

   if(!name|| !name.trim() || !clean_handle) {
        return res.status(400).json({message:'Name and handle required'});
   }

   if(users.some((u)=>u._id!==req.currentUser._id && u.handle.toLowerCase()===clean_handle)) {
        return res.status(409).json({message:'Handle Taken'});
   }

  req.currentUser.name= name.trim();
  req.currentUser.handle= clean_handle;
  req.currentUser.bio= bio.trim();
  req.currentUser.onboarded= true;

  for(const targetId of followIds) {
    const target= users.find((u)=>u._id===targetId);
    
        if(!target || target._id===req.currentUser._id) {
            continue;
        }

        if(!req.currentUser.following.includes(target._id)) {
            req.currentUser.following.push(target._id);
            target.followers.push(req.currentUser._id);
            notifications.push({_id:makeId('notif'),recipient: target._id,actor:req.currentUser._id,type:'follow',
                post:null,read:false,createdAt: new Date().toISOString()
            });
        }

  }

  return res.json(toSafeUser(req.currentUser));
}

function updateProfile(req,res) {
    const {name,bio} = req.body || {};

    if(!name || !name.trim()) {
        return res.status(400).json({message:'Name required'});
    }

    req.currentUser.name= name.trim();

        if(bio!==undefined) {
            req.currentUser.bio= bio.trim();
        }

    return res.json(toSafeUser(req.currentUser));
}

function getProfile(req,res) {
    const found_user= users.find((u)=>u.handle.toLowerCase()===req.params.handle.toLowerCase());

        if(!found_user) {
           return res.status(404).json({message:'User not found'});
        }
        
        const formatProfilePost = (p) => {
            const post_author = users.find((u)=>u._id===p.author);
            const reply_count = posts.filter((r)=>r.parentPostId===p._id).length;
            return {...p, author: post_author ? toSafeUser(post_author) : null, reply_count};
        };

        const byNewest = (a,b) => new Date(b.createdAt) - new Date(a.createdAt);

        const user_posts = posts
            .filter((p) => (p.author === found_user._id || p.reposts.includes(found_user._id)) && p.parentPostId === null)
            .sort(byNewest)
            .map(formatProfilePost);

        const user_replies = posts
            .filter((p) => p.author === found_user._id && p.parentPostId !== null)
            .sort(byNewest)
            .map(formatProfilePost);

        const user_likes = posts
            .filter((p) => p.likes.includes(found_user._id))
            .sort(byNewest)
            .map(formatProfilePost);

        return res.json({
            user: toSafeUser(found_user),
            posts: user_posts,
            replies: user_replies,
            likes: user_likes,
        });
}

function toggleFollow(req,res) {

    const target= users.find((u)=>u._id===req.params.id);

        if(!target) {
            return res.status(404).json({message:'User not found'});
        }
        
        if(target._id===req.currentUser._id) {
            return res.status(400).json({message:'Cannot follow self'});
        }

        const already= req.currentUser.following.includes(target._id);

            if(already) {
               req.currentUser.following=req.currentUser.following.filter((u)=>u!==target._id);
               target.followers=target.followers.filter((u)=>u!==req.currentUser._id);
            }

            else {
                req.currentUser.following.push(target._id);
                target.followers.push(req.currentUser._id);

                const notif_number= notifications.length +1;

                notifications.push( {
                    _id: 'notif_'+notif_number,
                    recipient: target._id,
                    actor: req.currentUser._id,
                    type: 'follow',
                    post: null,
                    read: false,
                    createdAt: new Date().toISOString(),
                 })
            }

            return res.json({user:toSafeUser(req.currentUser),target:toSafeUser(target)});
}

module.exports = {getSuggestions,completeOnboarding,updateProfile,getProfile,toggleFollow}