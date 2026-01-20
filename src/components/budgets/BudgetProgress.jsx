import { AlertTriangle, CheckCircle, Clock, Pause } from 'lucide-react';

const BudgetProgress = ({ budget }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'ACTIVE':
                return 'bg-blue-500';
            case 'EXCEEDED':
                return 'bg-red-500';
            case 'COMPLETED':
                return 'bg-green-500';
            case 'PAUSED':
                return 'bg-gray-500';
            default:
                return 'bg-gray-500';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'ACTIVE':
                return <Clock className="w-4 h-4" />;
            case 'EXCEEDED':
                return <AlertTriangle className="w-4 h-4" />;
            case 'COMPLETED':
                return <CheckCircle className="w-4 h-4" />;
            case 'PAUSED':
                return <Pause className="w-4 h-4" />;
            default:
                return <Clock className="w-4 h-4" />;
        }
    };

    const getProgressColor = () => {
        if (budget.percentUsed >= 100) return 'bg-red-500';
        if (budget.percentUsed >= budget.thresholdPercent) return 'bg-yellow-500';
        return 'bg-green-500';
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(amount);
    };

    return (
        <div className="space-y-3">
            {/* Header with status */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(budget.status)}`}>
                        {getStatusIcon(budget.status)}
                        {budget.status}
                    </span>
                    {budget.isThresholdExceeded && (
                        <span className="text-xs text-yellow-400">
                            Threshold Exceeded
                        </span>
                    )}
                </div>
                <span className="text-sm text-gray-400">
                    {budget.percentUsed.toFixed(1)}%
                </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
                    style={{ width: `${Math.min(budget.percentUsed, 100)}%` }}
                />
            </div>

            {/* Amount details */}
            <div className="flex justify-between text-sm">
                <span className="text-gray-300">
                    Spent: {formatCurrency(budget.spentAmount)}
                </span>
                <span className="text-gray-300">
                    Limit: {formatCurrency(budget.limitAmount)}
                </span>
            </div>

            {/* Period info */}
            <div className="text-xs text-gray-400">
                {budget.startDate} to {budget.endDate}
                {!budget.isPeriodActive && (
                    <span className="ml-2 text-yellow-400">(Period Ended)</span>
                )}
            </div>
        </div>
    );
};

export default BudgetProgress;