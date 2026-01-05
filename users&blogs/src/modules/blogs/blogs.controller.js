const express = require('express');
const { addBlog, allBlogs, userBlogs, blogById, updateBlog, deleteBlog } = require('../blogs/blogs.service.js');
const router = express.Router();


router.post('/addBlog', addBlog)

router.get('/allBlogs', allBlogs)

router.get('/userBlogs/:userId', userBlogs)

router.get('/blog/:id' , blogById) 

router.patch('/updateBlog/:id', updateBlog)

router.delete('/deleteBlog/:id' , deleteBlog) 




module.exports = router;