const express = require('express');
const router = express.Router();
const { requireUser } = require('../middleware/requireUser');
const  {getSuggestions,completeOnboarding,updateProfile,getProfile,toggleFollow} = require('../controllers/userController');

    router.get('/suggestions',requireUser,getSuggestions);
    router.put('/onboarding',requireUser,completeOnboarding);
    router.put('/profile',requireUser,updateProfile);
    router.get('/:handle',getProfile);
    router.post('/:id/follow',requireUser,toggleFollow);

module.exports = router;
