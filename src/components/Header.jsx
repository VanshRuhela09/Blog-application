//building header component having buttons to navigate to home and add blog page and see all blogs page
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useTheme();
    
    return (
        <header className="bg-gray-800 dark:bg-gray-950 text-white p-4">
            <nav className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold">Blog Application</h1>
                <div className="flex items-center space-x-4">
                    <Link to="/" className="hover:text-gray-400">Home</Link>
                    <Link to="/add" className="hover:text-gray-400">Add Blog</Link>
                    <Link to="/all-blogs" className="hover:text-gray-400">All Blogs</Link>
                    <button 
                        onClick={toggleTheme}
                        className="ml-4 px-3 py-2 rounded bg-gray-700 hover:bg-gray-600 transition"
                        aria-label="Toggle theme"
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </div>
            </nav>

        </header>
    );
}   
export default Header;