import { useSelector } from 'react-redux';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import SearchBar from '../components/SearchBar';
function Home() {
    const blogs = useSelector((state) => state.Blog.Blogs);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Filter blogs based on search term
    const filteredBlogs = blogs.filter(blog => {
        const searchLower = searchTerm.toLowerCase();
        return (
            blog.title.toLowerCase().includes(searchLower) ||
            blog.content.toLowerCase().includes(searchLower) ||
            blog.author.toLowerCase().includes(searchLower) ||
            blog.category.toLowerCase().includes(searchLower)
        );
    });
    
    const sortedBlogs = [...filteredBlogs].sort((a, b) => b.likes - a.likes).slice(0, 3);    
    return (
        <>
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Welcome , to this platform</h1>
                <SearchBar 
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    placeholder="Search blogs by title, content, author, or category..."
                />
                {sortedBlogs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                            {searchTerm ? `No blogs found matching "${searchTerm}"` : 'No blogs available yet.'}
                        </p>
                        <Link 
                            to="/add" 
                            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                        >
                            Create Your First Blog
                        </Link>
                    </div>
                ) : (
                    <>
                        <h1 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                            {searchTerm ? `Top ${sortedBlogs.length} result(s) for "${searchTerm}"` : 'Here are some top blogs for you'}
                        </h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {sortedBlogs.map((blog) => (
                            <BlogCard
                                key={blog.id}
                                id={blog.id}
                                title={blog.title} 
                                content={blog.content}
                                likes={blog.likes}
                                author={blog.author}
                                category={blog.category}
                            />
                        ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

export default Home;