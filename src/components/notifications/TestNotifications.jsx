 import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, CreditCard } from 'lucide-react';

const TestNotifications = () => {
    const [loading, setLoading] = useState(false);

    const createTestNotification = async (type, message) => {
        setLoading(true);
        try {
            // This would typically be done by the backend automatically
            // For testing, you can manually insert into database or create API endpoint
            console.log(`Creating ${type} notification: ${message}`);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            alert(`Test notification created: ${message}`);
        } catch (error) {
            console.error('Failed to create test notification:', error);
        } finally {
            setLoading(false);
        }
    };

    const testNotifications = [
        {
            type: 'BUDGET_EXCEEDED',
            icon: AlertTriangle,
            color: 'text-red-500',
            message: 'Budget exceeded for Groceries! Spent ₹5,500.00 out of ₹5,000.00 limit.',
            title: 'Budget Exceeded'
        },
        {
            type: 'GOAL_COMPLETED',
            icon: CheckCircle,
            color: 'text-green-500',
            message: 'Congratulations! You\'ve completed your financial goal: Emergency Fund',
            title: 'Goal Completed'
        },
        {
            type: 'RECURRING_PAYMENT_EXECUTED',
            icon: CreditCard,
            color: 'text-blue-500',
            message: 'Recurring payment executed: Netflix Subscription - ₹199.00',
            title: 'Payment Executed'
        }
    ];

    return (
        <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
            <div className="flex items-center gap-2 mb-4">
                <Bell className="w-5 h-5 text-white" />
                <h3 className="text-lg font-semibold text-white">Test Notifications</h3>
            </div>
            
            <div className="space-y-3">
                {testNotifications.map((notification, index) => (
                    <button
                        key={index}
                        onClick={() => createTestNotification(notification.type, notification.message)}
                        disabled={loading}
                        className="w-full p-3 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors text-left disabled:opacity-50"
                    >
                        <div className="flex items-start gap-3">
                            <notification.icon className={`w-5 h-5 ${notification.color} mt-0.5`} />
                            <div>
                                <h4 className="text-white font-medium">{notification.title}</h4>
                                <p className="text-gray-300 text-sm mt-1">{notification.message}</p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>
            
            <p className="text-xs text-gray-400 mt-4">
                Click any notification above to test the notification system
            </p>
        </div>
    );
};

export default TestNotifications;