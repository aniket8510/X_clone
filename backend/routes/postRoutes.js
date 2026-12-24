const express= require('express');
const router= express.Router();
const { requireUser } = require('../middleware/requireUser');
const { getFeed, getBookmarks, createPost, getPostThread, deletePost, toggleLike, toggleRepost, toggleBookmark, createReply } = require('../controllers/postController');

router.get('/feed', requireUser, getFeed);
router.get('/bookmarks', requireUser, getBookmarks);
router.post('/', requireUser, createPost);
router.get('/:id', getPostThread);
router.delete('/:id', requireUser, deletePost);
router.post('/:id/like', requireUser, toggleLike);
router.post('/:id/repost', requireUser, toggleRepost);
router.post('/:id/bookmark', requireUser, toggleBookmark);  
router.post('/:id/reply', requireUser, createReply);

module.exports = router;