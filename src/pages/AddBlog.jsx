import BlogForm from '../components/BlogForm';
function AddBlog() {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Add New Blog</h1>
            <BlogForm />
        </div>
    );
}
export default AddBlog;