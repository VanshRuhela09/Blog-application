import { FaExclamationTriangle } from "react-icons/fa";

function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl p-6 max-w-md w-full mx-4 transform transition-all">
                {/* Warning Icon */}
                <div className="flex items-center justify-center mb-4">
                    <div className="bg-red-100 dark:bg-red-900 p-3 rounded-full">
                        <FaExclamationTriangle className="text-red-600 dark:text-red-400" size={32} />
                    </div>
                </div>
                
                {/* Title */}
                <h2 className="text-2xl font-bold text-center mb-3 text-gray-900 dark:text-white">
                    {title}
                </h2>
                
                {/* Message */}
                <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
                    {message}
                </p>
                
                {/* Action Buttons */}
                <div className="flex gap-3 justify-center">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-400 dark:hover:bg-gray-600 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-6 py-2.5 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmModal;
