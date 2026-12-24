const express = require('express');
const router= express.Router();
const {search,getTrends,getNotifications,markNotificationsRead} = require('../controllers/exploreController');
const {requireUser} = require('../middleware/requireUser');

router.get('/search', search);
router.get('/trends', getTrends);
router.get('/notifications', requireUser, getNotifications);
router.post('/notifications/read', requireUser, markNotificationsRead);

module.exports = router;