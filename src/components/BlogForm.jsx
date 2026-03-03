import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBlog } from '../features/Blogs/Blog';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';
function BlogForm({ initialTitle = '', initialContent = '', initialCategory = '', initialAuthor = '' , onSubmit }) {
    const [title, setTitle] = useState(initialTitle);
    const [content, setContent] = useState(initialContent);
    const [category, setCategory] = useState(initialCategory);
    const [author, setAuthor] = useState(initialAuthor);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { showToast } = useToast();
    
    const validateField = (name, value) => {
        let error = '';
        
        switch(name) {
            case 'title':
                if (!value.trim()) {
                    error = 'Title is required';
                } else if (value.trim().length < 3) {
                    error = 'Title must be at least 3 characters';
                } else if (value.trim().length > 100) {
                    error = 'Title must not exceed 100 characters';
                }
                break;
            case 'content':
                if (!value.trim()) {
                    error = 'Content is required';
                } else if (value.trim().length < 10) {
                    error = 'Content must be at least 10 characters';
                } else if (value.trim().length > 5000) {
                    error = 'Content must not exceed 5000 characters';
                }
                break;
            case 'category':
                if (!value) {
                    error = 'Please select a category';
                }
                break;
            case 'author':
                if (!value.trim()) {
                    error = 'Author name is required';
                } else if (value.trim().length < 2) {
                    error = 'Author name must be at least 2 characters';
                } else if (value.trim().length > 50) {
                    error = 'Author name must not exceed 50 characters';
                } else if (!/^[a-zA-Z\s]+$/.test(value.trim())) {
                    error = 'Author name can only contain letters and spaces';
                }
                break;
            default:
                break;
        }
        
        return error;
    };
    
    const handleBlur = (field) => {
        setTouched({ ...touched, [field]: true });
        const error = validateField(field, eval(field));
        setErrors({ ...errors, [field]: error });
    };
    
    const handleChange = (field, value) => {
        switch(field) {
            case 'title':
                setTitle(value);
                break;
            case 'content':
                setContent(value);
                break;
            case 'category':
                setCategory(value);
                break;
            case 'author':
                setAuthor(value);
                break;
            default:
                break;
        }
        
        if (touched[field]) {
            const error = validateField(field, value);
            setErrors({ ...errors, [field]: error });
        }
    };
    
    const validateAll = () => {
        const newErrors = {
            title: validateField('title', title),
            content: validateField('content', content),
            category: validateField('category', category),
            author: validateField('author', author)
        };
        
        setErrors(newErrors);
        setTouched({ title: true, content: true, category: true, author: true });
        
        return !Object.values(newErrors).some(error => error !== '');
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateAll()) {
            showToast('Please fix all validation errors', 'error');
            return;
        }
        
        if (onSubmit) {
            onSubmit({ title, content, category, author });
        } else {
            dispatch(addBlog({ title, content, category, author }));
            setTitle('');
            setContent('');
            setCategory('');
            setAuthor('');
            setErrors({});
            setTouched({});
            showToast('Blog added successfully!', 'success');
            navigate('/');
        }
    };
    
    const getInputClassName = (field) => {
        const baseClass = "w-full p-2 mb-1 border rounded bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2";
        if (touched[field] && errors[field]) {
            return `${baseClass} border-red-500 focus:ring-red-500`;
        }
        return `${baseClass} border-gray-300 dark:border-gray-600 focus:ring-blue-500`;
    };
    
    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 bg-white dark:bg-gray-800 shadow-md rounded-md">
            {/* Title Field */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Title *"
                    value={title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    onBlur={() => handleBlur('title')}
                    className={getInputClassName('title')}
                />
                {touched.title && errors.title && (
                    <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                )}
            </div>
            
            {/* Content Field */}
            <div className="mb-4">
                <textarea
                    placeholder="Content *"
                    value={content}
                    onChange={(e) => handleChange('content', e.target.value)}
                    onBlur={() => handleBlur('content')}
                    rows="6"
                    className={getInputClassName('content')}
                />
                {touched.content && errors.content && (
                    <p className="text-red-500 text-sm mt-1">{errors.content}</p>
                )}
            </div>
            
            {/* Category Field */}
            <div className="mb-4">
                <select
                    value={category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    onBlur={() => handleBlur('category')}
                    className={getInputClassName('category')}
                >
                    <option value="">Select Category *</option>
                    <option value="Technology">Technology</option>
                    <option value="Health">Health</option>
                    <option value="Finance">Finance</option>
                    <option value="Education">Education</option>
                </select>
                {touched.category && errors.category && (
                    <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                )}
            </div>
            
            {/* Author Field */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Author *"
                    value={author}
                    onChange={(e) => handleChange('author', e.target.value)}
                    onBlur={() => handleBlur('author')}
                    className={getInputClassName('author')}
                />
                {touched.author && errors.author && (
                    <p className="text-red-500 text-sm mt-1">{errors.author}</p>
                )}
            </div>
            
            <button 
                type="submit" 
                className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 font-semibold transition"
            >
                Submit
            </button>
        </form>
    );
}
export default BlogForm;