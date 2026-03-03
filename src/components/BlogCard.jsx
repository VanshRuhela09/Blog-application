import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { removeBlog, likeBlog, unlikeBlog } from "../features/Blogs/Blog";
import { FaEye, FaEdit, FaHeart, FaTrash, FaRegHeart } from "react-icons/fa";
import ConfirmModal from "./ConfirmModal";
import { useToast } from "../contexts/ToastContext";

function BlogCard({id, title , content , likes , author , category}) {
    
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const likedBlogs = useSelector((state) => state.Blog.likedBlogs);
    const isLiked = likedBlogs.includes(id);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const { showToast } = useToast();
    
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
    
    const handleDelete = () => {
        setShowDeleteModal(true);
    };
    
    const confirmDelete = () => {
        dispatch(removeBlog(id));
        setShowDeleteModal(false);
        showToast('Blog deleted successfully!', 'success');
    };
    
    const cancelDelete = () => {
        setShowDeleteModal(false);
    };
    
    return (
        <div className="bg-gray-300 dark:bg-gray-800 max-w-sm p-4 rounded-lg shadow-md relative">
            {/* Category Tag */}
            <span className="absolute top-3 right-3 px-3 py-1 bg-purple-500 text-white text-xs font-semibold rounded-full">
                {category}
            </span>
            
            {/* Profile Avatar */}
            <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                    {getInitial(author)}
                </div>
                <span className="ml-3 text-gray-700 dark:text-gray-300 font-semibold">{author}</span>
            </div>
            
            <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{title}</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{content.substring(0, 50)}...</p>
            
            {/* Like Section */}
            <div className="flex items-center gap-3 mt-4 mb-3">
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
            
            {/* Action Buttons */}
            <div className="flex justify-around items-center mt-4 pt-4 border-t border-gray-400 dark:border-gray-600">
                <button 
                    className="p-3 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition" 
                    onClick={()=>{navigate(`/blog/${id}`)}}
                    title="View"
                >
                    <FaEye size={18} />
                </button>
                <button 
                    className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition" 
                    onClick={()=>{navigate(`/edit/${id}`)}}
                    title="Edit"
                >
                    <FaEdit size={18} />
                </button>
                <button 
                    className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition" 
                    onClick={handleDelete}
                    title="Delete"
                >
                    <FaTrash size={18} />
                </button>
            </div>
            
            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={cancelDelete}
                onConfirm={confirmDelete}
                title="Delete Blog?"
                message="Are you sure you want to delete this blog? This action cannot be undone."
            />
        </div>
    );
}
export default BlogCard;