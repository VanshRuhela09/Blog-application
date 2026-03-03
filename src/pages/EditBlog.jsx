import { useDispatch, useSelector } from 'react-redux';
import { editBlog } from '../features/Blogs/Blog';
import { useNavigate, useParams } from 'react-router-dom';
import BlogForm from '../components/BlogForm';
import { useToast } from '../contexts/ToastContext';
function EditBlog() {
    const { id } = useParams();
    const blogs = useSelector((state) => state.Blog.Blogs);
    const blog = blogs.find((blog) => blog.id === id);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { showToast } = useToast();
    const handleEdit = (updatedBlog) => {
        dispatch(editBlog({ id, ...updatedBlog }));
        showToast('Blog updated successfully!', 'success');
        navigate('/');
    }
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Edit Blog</h1>
            {blog ? (
                <BlogForm
                    initialTitle={blog.title}
                    initialContent={blog.content}
                    initialCategory={blog.category}
                    initialAuthor={blog.author}
                    onSubmit={handleEdit}
                />
            ) : (
                <p className="text-gray-900 dark:text-white">Blog not found</p>
            )}
        </div>
    );
}
export default EditBlog;