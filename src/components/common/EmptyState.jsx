const EmptyState = ({ icon: Icon, title, description, action }) => {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            {Icon && (
                <div className="p-4 rounded-full bg-white/10 mb-4">
                    <Icon className="w-12 h-12 text-gray-400" />
                </div>
            )}
            <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
            {description && (
                <p className="text-gray-400 mb-4 max-w-md">{description}</p>
            )}
            {action && <div className="mt-2">{action}</div>}
        </div>
    );
};

export default EmptyState;
