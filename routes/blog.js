const express = require('express')
const path = require('path')
const router = express.Router()
const blogs = require ('../data/blogs.js')

router.get('/',(req,res) => {
    // res.sendFile(path.join(__dirname,'../templates/index.html'))
    res.render('home');
})
router.get('/blog',(req,res) => {
   // res.sendFile(path.join(__dirname,'../templates/blogHome.html'))
    res.render('blogHome',{
        blogs: blogs
    });
})
router.get('/blogpost/:slug',(req,res) => {
    myBlogs = blogs.filter((e)=>{
       return e.slug == req.params.slug;
    })
   console.log(myBlogs);
    // res.sendFile(path.join(__dirname,'../templates/blogpage.html'))
    res.render('blogPage',{
        title:myBlogs[0].title,
        content:myBlogs[0].content
    });
})

module.exports = router