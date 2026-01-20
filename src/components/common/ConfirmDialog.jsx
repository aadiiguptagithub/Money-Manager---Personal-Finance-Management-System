import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', cancelText = 'Cancel', variant = 'danger' }) => {
    if (!isOpen) return null;

    const variantStyles = {
        danger: 'from-red-500 to-rose-600',
        warning: 'from-yellow-500 to-orange-600',
        info: 'from-blue-500 to-indigo-600',
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Dialog Content */}
            <div className="relative w-full max-w-md backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-2xl p-6">
                <div className="flex flex-col items-center text-center">
                    {/* Icon */}
                    <div className={`p-3 rounded-full bg-gradient-to-br ${variantStyles[variant]} mb-4`}>
                        <AlertTriangle className="w-6 h-6 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

                    {/* Message */}
                    <p className="text-gray-300 mb-6">{message}</p>

                    {/* Actions */}
                    <div className="flex gap-3 w-full">
                        <Button
                            onClick={onClose}
                            variant="outline"
                            className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                            {cancelText}
                        </Button>
                        <Button
                            onClick={() => {
                                onConfirm();
                                onClose();
                            }}
                            className={`flex-1 bg-gradient-to-r ${variantStyles[variant]} text-white hover:opacity-90`}
                        >
                            {confirmText}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
