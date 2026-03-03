import { useEffect } from 'react';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

function Toast({ message, type = 'success', onClose, duration = 3000 }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);
        
        return () => clearTimeout(timer);
    }, [duration, onClose]);
    
    const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
    const Icon = type === 'success' ? FaCheckCircle : FaTimesCircle;
    
    return (
        <div className={`fixed top-5 right-5 z-50 ${bgColor} text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 animate-slide-in-right min-w-[300px]`}>
            <Icon size={24} />
            <span className="font-semibold">{message}</span>
            <button 
                onClick={onClose}
                className="ml-auto text-white hover:text-gray-200 font-bold text-xl"
            >
                ×
            </button>
        </div>
    );
}

export default Toast;
