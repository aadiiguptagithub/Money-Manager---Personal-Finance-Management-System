import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import dashboardService from '../services/dashboardService';
import { useToast } from '../hooks/useToast';
import Loader from '../components/common/Loader';

const Dashboard = () => {
    const { user } = useAuth();
    const toast = useToast();
    const [stats, setStats] = useState({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        totalTransactions: 0,
        totalBudgets: 0,
        activeBudgets: 0,
        exceededBudgets: 0,
        recentTransactions: [],
        upcomingBudgets: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                setLoading(true);
                const response = await dashboardService.getDashboardStats();
                if (response.success) {
                    setStats(response.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardStats();
    }, []);

    const StatCard = ({ title, value, icon: Icon, trend, color, subText }) => (
        <Card className="backdrop-blur-md bg-white/5 border-white/10 shadow-lg hover:shadow-xl transition-all hover:bg-white/10">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">{title}</CardTitle>
                <div className={`p-2.5 rounded-xl ${color}`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-white tracking-tight">₹{value.toLocaleString()}</div>
                {trend && (
                    <p className="text-xs text-slate-400 mt-1 font-medium">
                        {trend > 0 ? '+' : ''}{trend}% from last month
                    </p>
                )}
                {subText && (
                    <p className="text-xs text-slate-400 mt-1">{subText}</p>
                )}
            </CardContent>
        </Card>
    );

    const chartData = [
        { name: 'Income', amount: Number(stats.totalIncome) || 0 },
        { name: 'Expense', amount: Number(stats.totalExpense) || 0 },
    ];

    const budgetData = [
        { name: 'Active', value: stats.activeBudgets || 0 },
        { name: 'Exceeded', value: stats.exceededBudgets || 0 },
        { name: 'Completed', value: (stats.totalBudgets - stats.activeBudgets - stats.exceededBudgets) || 0 }
    ].filter(item => item.value > 0);

    const COLORS = ['#22c55e', '#ef4444', '#3b82f6'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            {loading ? (
                <Loader />
            ) : (
                <>
                    {/* Welcome Section */}
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                            Welcome back, {user?.firstName}! 👋
                        </h1>
                        <p className="text-slate-300 font-medium">
                            Here's your financial overview for this month (January).
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <StatCard
                            title="Total Income"
                            value={Number(stats.totalIncome) || 0}
                            icon={TrendingUp}
                            color="bg-emerald-500/20 text-emerald-500"
                        />
                        <StatCard
                            title="Total Expense"
                            value={Number(stats.totalExpense) || 0}
                            icon={TrendingDown}
                            color="bg-rose-500/20 text-rose-500"
                        />
                        <StatCard
                            title="Current Balance"
                            value={Number(stats.balance) || 0}
                            icon={DollarSign}
                            color="bg-violet-500/20 text-violet-500"
                        />
                        <StatCard
                            title="Total Budgets"
                            value={stats.totalBudgets || 0}
                            icon={Wallet}
                            color="bg-blue-500/20 text-blue-500"
                            subText={`${stats.activeBudgets} Active • ${stats.exceededBudgets} Exceeded`}
                        />
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Income vs Expense Chart */}
                        <div className="lg:col-span-2">
                            <Card className="backdrop-blur-md bg-white/5 border-white/10 shadow-lg h-full">
                                <CardHeader>
                                    <CardTitle className="text-lg font-bold text-white">Financial Summary</CardTitle>
                                </CardHeader>
                                <CardContent className="pl-0">
                                    <div className="w-full h-[300px]" style={{ width: '100%', height: 300 }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />
                                                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                                <Tooltip
                                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                                                    cursor={{ fill: '#ffffff05' }}
                                                />
                                                <Bar dataKey="amount" fill="#8884d8" radius={[8, 8, 0, 0]} barSize={50}>
                                                    {chartData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.name === 'Income' ? '#10b981' : '#f43f5e'} />
                                                    ))}
                                                </Bar>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Budget Distribution */}
                        <div className="lg:col-span-1">
                            <Card className="backdrop-blur-md bg-white/5 border-white/10 shadow-lg h-full">
                                <CardHeader>
                                    <CardTitle className="text-lg font-bold text-white">Budget Status</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="w-full h-[300px] flex items-center justify-center" style={{ width: '100%', height: 300 }}>
                                        {budgetData.length > 0 ? (
                                            <ResponsiveContainer width="100%" height="100%">
                                                <PieChart>
                                                    <Pie
                                                        data={budgetData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={60}
                                                        outerRadius={100}
                                                        paddingAngle={5}
                                                        dataKey="value"
                                                    >
                                                        {budgetData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#fff' }} />
                                                    <Legend wrapperStyle={{ paddingTop: '20px' }} formatter={(value) => <span className="text-slate-300">{value}</span>} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        ) : (
                                            <div className="text-center text-slate-400">
                                                <p>No active budgets</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Recent Transactions Table */}
                    <Card className="backdrop-blur-md bg-white/5 border-white/10 shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-xl font-bold text-white">Recent Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {stats.recentTransactions && stats.recentTransactions.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-white/10 hover:bg-white/5">
                                            <TableHead className="text-slate-300">Title</TableHead>
                                            <TableHead className="text-slate-300">Category</TableHead>
                                            <TableHead className="text-slate-300">Date</TableHead>
                                            <TableHead className="text-right text-slate-300">Amount</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {stats.recentTransactions.map((transaction) => (
                                            <TableRow key={transaction.id} className="border-white/10 hover:bg-white/5 border-b-0">
                                                <TableCell className="font-medium text-white">
                                                    <div>
                                                        {transaction.title}
                                                        {transaction.description && (
                                                            <p className="text-xs text-slate-400 font-normal">{transaction.description}</p>
                                                        )}
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-slate-300">{transaction.categoryName || 'Uncategorized'}</TableCell>
                                                <TableCell className="text-slate-300">
                                                    {new Date(transaction.transactionDate).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell className={`text-right font-bold ${transaction.type === 'INCOME' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                    {transaction.type === 'INCOME' ? '+' : '-'}₹{Number(transaction.amount).toLocaleString()}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="text-center py-12 text-slate-400">
                                    <Wallet className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                    <p className="text-lg font-medium">No transactions yet</p>
                                    <p className="text-sm">Start tracking your finances by adding your first transaction.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
};

export default Dashboard;

