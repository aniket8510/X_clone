const express = require('express');
const cors = require('cors');
const authRoutes=require('./routes/authRoutes');
const userRoutes= require('./routes/userRoutes');
const postRoutes= require('./routes/postRoutes');
const exploreRoutes= require('./routes/exploreRoutes');

const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(logger);
    app.use('/api/auth',authRoutes);
    app.use('/api/users',userRoutes);
    app.use('/api/posts',postRoutes);

    function logger(req,res,next) {
        console.log(req.method,req.originalUrl);
        next();
    }

        app.get('/api/health', (req,res)=> {
            res.json({status: 'ok'});
        })

    function errorHandler(err,req,res,next) {
        if(err) {
            console.error(err);
            res.status(err.status || 500).json({message: err.message || 'Server error'});
        }
    }    

    app.use('/api',exploreRoutes);
    app.use(errorHandler);
    app.listen(process.env.PORT || 8000, ()=> {
        console.log('Server running on port '+(process.env.PORT || 8000));
    });

