import { createSlice, nanoid } from "@reduxjs/toolkit";

// Helper function to load blogs from localStorage
const loadBlogsFromLocalStorage = () => {
    try {
        const serializedBlogs = localStorage.getItem('blogs');
        if (serializedBlogs === null) {
            // Return empty array if nothing in localStorage
            return [];
        }
        return JSON.parse(serializedBlogs);
    } catch (err) {
        console.error("Could not load blogs from localStorage", err);
        return [];
    }
};

// Helper function to save blogs to localStorage
export const saveBlogsToLocalStorage = (blogs) => {
    try {
        const serializedBlogs = JSON.stringify(blogs);
        localStorage.setItem('blogs', serializedBlogs);
    } catch (err) {
        console.error("Could not save blogs to localStorage", err);
    }
};

// Helper function to load liked blogs from localStorage
const loadLikedBlogs = () => {
    try {
        const likedBlogs = localStorage.getItem('likedBlogs');
        return likedBlogs ? JSON.parse(likedBlogs) : [];
    } catch (err) {
        console.error("Could not load liked blogs from localStorage", err);
        return [];
    }
};

// Helper function to save liked blogs to localStorage
const saveLikedBlogs = (likedBlogs) => {
    try {
        localStorage.setItem('likedBlogs', JSON.stringify(likedBlogs));
    } catch (err) {
        console.error("Could not save liked blogs to localStorage", err);
    }
};

const BlogSlice = createSlice({
    name:"Blog",
    initialState : {
        Blogs : loadBlogsFromLocalStorage(),
        likedBlogs: loadLikedBlogs() // Array of blog IDs the user has liked
    },
    reducers : {
        addBlog : (state , actions)=>{
            const blog = {
                id:nanoid(),
                title:actions.payload.title,
                content:actions.payload.content,
                likes:0,
                author:actions.payload.author,
                category:actions.payload.category
            }
            state.Blogs.push(blog);
        },
        removeBlog : (state , actions)=>{
            state.Blogs = state.Blogs.filter((currBlog)=>(
                currBlog.id !== actions.payload
            ));
        },
        editBlog : (state , actions)=>{
            const tempBlog = state.Blogs.find((currBlog)=>(
                currBlog.id === actions.payload.id

            ));

            const title = actions.payload.title;
            const content = actions.payload.content;
            const author = actions.payload.author;
            const category = actions.payload.category;
            if(tempBlog){
                tempBlog.title = title;
                tempBlog.content = content;
                tempBlog.author = author;
                tempBlog.category = category;
            }

        },
        likeBlog : (state , actions)=>{
            const blogId = actions.payload;
            const tempBlog = state.Blogs.find((currBlog)=> currBlog.id === blogId);
            
            // Check if user already liked this blog
            const alreadyLiked = state.likedBlogs.includes(blogId);
            
            if(tempBlog && !alreadyLiked){
                tempBlog.likes += 1;
                state.likedBlogs.push(blogId);
                saveLikedBlogs(state.likedBlogs);
            }
        },
        unlikeBlog : (state , actions)=>{
            const blogId = actions.payload;
            const tempBlog = state.Blogs.find((currBlog)=> currBlog.id === blogId);
            
            // Check if user has liked this blog
            const alreadyLiked = state.likedBlogs.includes(blogId);
            
            if(tempBlog && alreadyLiked){
                tempBlog.likes = Math.max(0, tempBlog.likes - 1);
                state.likedBlogs = state.likedBlogs.filter(id => id !== blogId);
                saveLikedBlogs(state.likedBlogs);
            }
        }
    }
})

export default BlogSlice.reducer;
export const {addBlog , removeBlog , editBlog , likeBlog, unlikeBlog} = BlogSlice.actions;