const {users,hashPassword,makeId, toSafeUser} = require('../data/store');

function signup (req,res) {
    const {username, password} = req.body || {};

    const clean= (username|| '').trim();

    if(!clean || !password || !password.trim()) {
        return res.status(400).json({message:'Username and Password are required'});
    }

    else {
        const do_we_have_user = users.some((u)=>u.username.toLowerCase()===clean.toLowerCase() || u.handle.toLowerCase()===clean.toLowerCase());

        if(do_we_have_user) {
            return res.status(409).json({message:'Username already taken'});
        }

        else {
            const new_user= {_id: makeId('u'), password: hashPassword(password), username: clean, 
                handle:clean.toLowerCase(), name:'', bio:'',followers:[], following: [],
                onboarded:false, isAI: false, createdAt: new Date().toISOString()
            }
            users.push(new_user);

            return res.status(201).json(toSafeUser(new_user));
        }
    }
}

function login(req,res) {
    const {username,password}= req.body || {};

    if(!username || !password) {
        return res.status(400).json({message:'Username and password are required'});
    }

    const user_valid = users.find((u)=>(u.username.toLowerCase()===username.toLowerCase() || u.handle.toLowerCase() === username.toLowerCase()) && u.password===hashPassword(password) );

    if(!user_valid) {
        return res.status(401).json({message:'Invalid Username or Password'});
    }
    else {
        return res.json(toSafeUser(user_valid));
    }
}

function getMe(req,res) {
    return res.json(toSafeUser(req.currentUser));
}

module.exports = {signup,login,getMe};