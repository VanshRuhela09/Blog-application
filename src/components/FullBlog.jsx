//creating component to show the full blog details when the user clicks on the view button in the blog component and also showing the title and content of the blog and also showing the number of likes in each blog and also showing the name of the author in each blog and also showing the category of the blog in each blog
import { useDispatch, useSelector } from "react-redux";
import { likeBlog, unlikeBlog } from "../features/Blogs/Blog";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function FullBlog({id, title , content , likes , author , category}) {
    
    const dispatch = useDispatch();
    const likedBlogs = useSelector((state) => state.Blog.likedBlogs);
    const isLiked = likedBlogs.includes(id);
    
    // Get first letter of author name
    const getInitial = (name) => {
        return name ? name.charAt(0).toUpperCase() : 'A';
    };
    
    const handleLikeToggle = () => {
        if (isLiked) {
            dispatch(unlikeBlog(id));
        } else {
            dispatch(likeBlog(id));
        }
    };
    
    return (
        <div className="bg-gray-300 dark:bg-gray-800 max-w-2xl p-6 rounded-lg shadow-md relative">
            {/* Category Tag */}
            <span className="absolute top-4 right-4 px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                {category}
            </span>
            
            {/* Profile Avatar */}
            <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                    {getInitial(author)}
                </div>
                <span className="ml-3 text-gray-700 dark:text-gray-300 font-semibold">{author}</span>
            </div>
            
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{title}</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6 text-base leading-relaxed">{content}</p>
            
            {/* Like Section */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-400 dark:border-gray-600">
                <button 
                    className={`p-3 ${isLiked ? 'bg-red-500 hover:bg-red-600' : 'bg-gray-500 hover:bg-gray-600'} text-white rounded-full transition`}
                    onClick={handleLikeToggle}
                    title={isLiked ? "Unlike" : "Like"}
                >
                    {isLiked ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
                </button>
                <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {likes} {likes === 1 ? 'Like' : 'Likes'}
                </span>
            </div>
        </div>
    );
}
export default FullBlog;
