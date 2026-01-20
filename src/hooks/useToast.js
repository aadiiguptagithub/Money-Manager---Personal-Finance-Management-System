import toast from 'react-hot-toast';

export const useToast = () => {
    const success = (message) => {
        toast.success(message, {
            duration: 3000,
            position: 'top-right',
            style: {
                background: '#10b981',
                color: '#fff',
            },
        });
    };

    const error = (message) => {
        toast.error(message, {
            duration: 4000,
            position: 'top-right',
            style: {
                background: '#ef4444',
                color: '#fff',
            },
        });
    };

    const loading = (message) => {
        return toast.loading(message, {
            position: 'top-right',
        });
    };

    const dismiss = (toastId) => {
        toast.dismiss(toastId);
    };

    return { success, error, loading, dismiss };
};
