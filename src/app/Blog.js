import { configureStore } from "@reduxjs/toolkit";
import BlogReducer from "../features/Blogs/Blog";
import { saveBlogsToLocalStorage } from "../features/Blogs/Blog";

// Middleware to save blogs to localStorage
const localStorageMiddleware = (store) => (next) => (action) => {
    const result = next(action);
    // Save to localStorage after any blog-related action
    if (action.type.startsWith('Blog/')) {
        const state = store.getState();
        saveBlogsToLocalStorage(state.Blog.Blogs);
    }
    return result;
};

export const store = configureStore({
    reducer: {
        Blog: BlogReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(localStorageMiddleware),
});