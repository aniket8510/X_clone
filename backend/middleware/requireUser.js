const {users} = require('../data/store');

function requireUser (req,res,next) {

    const user_id_req= req.headers['x-user-id'];
    const user_present= users.find((u)=>u._id===user_id_req);

    if(!user_present) {
        return res.status(401).json({message:'Please log in'});
    }
    else {
        req.currentUser= user_present;
        next();
    }
}

module.exports= {requireUser};