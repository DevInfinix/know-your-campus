import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
import useStore from '../../store/useStore';
import { auth } from '../../lib/firebase';

const DashboardLayout = () => {
    const { setUser } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((u) => {
            if (!u) {
                navigate('/login');
            } else {
                setUser(u);
            }
        });
        return () => unsubscribe();
    }, [navigate, setUser]);

    return (
        <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
            <Sidebar />
            <div className="flex flex-col flex-1 w-0 overflow-hidden"> 
                <TopNav />
                <main className="flex-1 overflow-auto p-6 relative">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
