import { FaSearch, FaTimes } from 'react-icons/fa';

function SearchBar({ searchTerm, onSearchChange, placeholder = "Search blogs..." }) {
    const handleClear = () => {
        onSearchChange('');
    };

    return (
        <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <FaSearch className="text-gray-400 dark:text-gray-500" />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                />
                {searchTerm && (
                    <button
                        onClick={handleClear}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                        <FaTimes />
                    </button>
                )}
            </div>
            {searchTerm && (
                <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Searching for: <span className="font-semibold">"{searchTerm}"</span>
                </p>
            )}
        </div>
    );
}

export default SearchBar;
