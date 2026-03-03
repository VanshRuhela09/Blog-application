//creatting a page where we will show the details of the blog when we click on the view button of the blog card
import { useSelector } from 'react-redux';
import FullBlog from '../components/FullBlog';
import { useParams } from 'react-router-dom';
function BlogDetail() {
    const { id } = useParams();
    const blogs = useSelector((state) => state.Blog.Blogs);
        const blog = blogs.find((blog) => blog.id === id);
    return (
        <>
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Blog Details</h1>
                <div className="">
                    {blog ? (
                        <FullBlog
                            id={blog.id}
                            title={blog.title}
                            content={blog.content}
                            likes={blog.likes}
                            author={blog.author}
                            category={blog.category}
                        />
                    ) : (
                        <p className="text-gray-900 dark:text-white">Blog not found</p>
                    )}
                </div>
            </div>
        </>
    );
}
export default BlogDetail;