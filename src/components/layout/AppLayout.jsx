import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import BottomNav from './BottomNav';
import Footer from './Footer';
import './AppLayout.css';

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-main">
        <TopBar />

        <main className="app-content" id="main-content">
          <Outlet />
        </main>

        <Footer />
      </div>

      <BottomNav />
    </div>
  );
}
