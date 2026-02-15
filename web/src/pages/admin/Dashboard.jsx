import { Card, CardBody } from "@heroui/react";
import { Users, Map as MapIcon, Calendar, CheckCircle, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <Card className="border-none bg-surface/50 backdrop-blur-sm">
        <CardBody className="flex flex-row items-center gap-4 p-6">
            <div className={`p-3 rounded-xl ${color}`}>
                <Icon size={24} className="text-white" />
            </div>
            <div>
                <p className="text-gray-400 text-sm font-medium">{title}</p>
                <h3 className="text-2xl font-bold text-white">{value}</h3>
            </div>
        </CardBody>
    </Card>
);

const Dashboard = () => {
    return (
        <div className="p-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Maps" value="12" icon={MapIcon} color="bg-blue-500" />
                <StatCard title="Active Events" value="3" icon={Calendar} color="bg-purple-500" />
                <StatCard title="Pending Committees" value="5" icon={Users} color="bg-orange-500" />
                <StatCard title="Total Check-ins" value="1,248" icon={CheckCircle} color="bg-green-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity Feed */}
                <div className="lg:col-span-2 bg-surface rounded-2xl border border-white/5 p-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Activity size={20} className="text-primary" />
                        Recent Activity
                    </h2>
                    <div className="space-y-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-4 items-start">
                                <div className="w-2 h-2 mt-2 rounded-full bg-primary shrink-0" />
                                <div>
                                    <p className="text-white text-sm">
                                        <span className="font-semibold text-primary">John Admin</span> uploaded a new map <span className="font-medium text-white/80">"Engineering Block A"</span>
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions or System Status */}
                <div className="space-y-6">
                    <Card className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10">
                        <CardBody className="p-6">
                            <h3 className="text-lg font-bold mb-2">System Status</h3>
                            <div className="flex items-center gap-2 text-success">
                                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                                All Systems Operational
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
