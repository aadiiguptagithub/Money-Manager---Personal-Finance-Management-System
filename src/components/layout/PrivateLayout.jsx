import Navbar from './Navbar';
import Sidebar from './Sidebar';

const PrivateLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <Navbar />
            <div className="flex pt-16">
                <Sidebar />
                <main className="flex-1 w-full p-4 lg:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default PrivateLayout;
