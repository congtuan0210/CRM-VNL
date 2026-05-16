import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Opportunities from './pages/Opportunities';
import Customers from './pages/Customers';
import Tasks from './pages/Tasks';
import Payments from './pages/Payments';
import Settings from './pages/Settings';
import Modal from './components/Modal';
import Toast from './components/Toast';
import AddCustomerForm from './components/forms/AddCustomerForm';
import AddOpportunityForm from './components/forms/AddOpportunityForm';
import AddTaskForm from './components/forms/AddTaskForm';
import AddPaymentForm from './components/forms/AddPaymentForm';

// Global state for modals
export const ModalContext = React.createContext();

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', label: 'Tổng quan', icon: 'dashboard' },
    { path: '/opportunities', label: 'Cơ hội', icon: 'auto_awesome' },
    { path: '/tasks', label: 'Công việc', icon: 'assignment' },
    { path: '/customers', label: 'Khách hàng', icon: 'group' },
    { path: '/payments', label: 'Thanh toán', icon: 'payments' },
    { path: '/settings', label: 'Cài đặt', icon: 'settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] sidebar-glass flex flex-col py-8 z-50">
      <div className="px-6 mb-10 flex flex-col items-start">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mb-2 shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-white">nest_eco_friendly</span>
        </div>
        <h1 className="text-xl font-bold text-primary">Vĩnh Hưng</h1>
        <p className="text-[10px] uppercase tracking-widest text-text-secondary opacity-60 font-medium">Bird's Nest CRM</p>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-3">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'text-text-secondary hover:bg-white/50 hover:text-primary'
              }`}
            >
              <span className={`material-symbols-outlined transition-transform duration-300 ${isActive ? '' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 mt-auto">
        <div className="glass-card !rounded-xl p-3 flex items-center gap-3 border border-white/20">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold border border-primary/10">
            AD
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-text-primary truncate">Admin Vĩnh Hưng</p>
            <p className="text-[10px] text-text-secondary">Premium Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Topbar = () => {
  return (
    <header className="fixed top-0 right-0 h-[64px] w-[calc(100%-240px)] z-40 sidebar-glass !border-r-0 !border-t-0 flex justify-between items-center px-8">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm group-focus-within:text-primary transition-colors">
            search
          </span>
          <input 
            className="w-full bg-white/40 border border-border-light rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-primary/50 focus:bg-white/80 transition-all"
            placeholder="Tìm kiếm khách hàng, cơ hội..."
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-text-secondary hover:text-primary transition-colors">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-warning rounded-full border-2 border-[#F9F5EE]"></span>
        </button>
        <div className="h-6 w-px bg-border-light/60"></div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-text-secondary hidden md:inline">Chào, Vĩnh Hưng</span>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-white shadow-sm overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Vinh+Hung&background=C89A3D&color=fff" alt="Avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

function App() {
  const location = useLocation();
  const [activeModal, setActiveModal] = useState(null); // 'customer', 'opportunity', 'task', 'payment'
  const [toast, setToast] = useState({ open: false, message: '' });
  const [isFabOpen, setIsFabOpen] = useState(false);

  const showToast = (message) => {
    setToast({ open: true, message });
  };

  const handleFormSubmit = (type) => {
    setActiveModal(null);
    showToast(`Đã thêm ${type} thành công!`);
  };

  const fabItems = [
    { icon: 'person_add', label: 'Khách hàng', type: 'customer' },
    { icon: 'auto_awesome', label: 'Cơ hội', type: 'opportunity' },
    { icon: 'add_task', label: 'Công việc', type: 'task' },
    { icon: 'add_card', label: 'Thanh toán', type: 'payment' },
  ];

  return (
    <ModalContext.Provider value={{ setActiveModal, showToast }}>
      <div className="min-h-screen bg-background">
        <Sidebar />
        <Topbar />
        <main className="ml-[240px] pt-[64px] min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-8 max-w-[1400px] mx-auto"
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/opportunities" element={<Opportunities />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Floating Action Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <AnimatePresence>
            {isFabOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0, y: 20 }}
                className="absolute bottom-16 right-0 mb-4 flex flex-col items-end gap-3"
              >
                {fabItems.map((item, idx) => (
                  <motion.button
                    key={item.type}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => {
                      setActiveModal(item.type);
                      setIsFabOpen(false);
                    }}
                    className="flex items-center gap-3 bg-white shadow-xl rounded-full px-4 py-2 hover:bg-primary hover:text-white transition-all group"
                  >
                    <span className="text-xs font-bold whitespace-nowrap">{item.label}</span>
                    <div className="w-8 h-8 rounded-full bg-primary/10 group-hover:bg-white/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm">{item.icon}</span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsFabOpen(!isFabOpen)}
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all ${isFabOpen ? 'bg-text-primary text-white rotate-45' : 'bg-primary text-white hover:scale-110'}`}
          >
            <span className="material-symbols-outlined text-2xl">add</span>
          </button>
        </div>

        {/* Modals */}
        <Modal 
          isOpen={activeModal === 'customer'} 
          onClose={() => setActiveModal(null)} 
          title="Thêm khách hàng mới"
        >
          <AddCustomerForm onSubmit={() => handleFormSubmit('khách hàng')} onCancel={() => setActiveModal(null)} />
        </Modal>

        <Modal 
          isOpen={activeModal === 'opportunity'} 
          onClose={() => setActiveModal(null)} 
          title="Tạo cơ hội bán hàng"
        >
          <AddOpportunityForm onSubmit={() => handleFormSubmit('cơ hội')} onCancel={() => setActiveModal(null)} />
        </Modal>

        <Modal 
          isOpen={activeModal === 'task'} 
          onClose={() => setActiveModal(null)} 
          title="Thêm công việc mới"
        >
          <AddTaskForm onSubmit={() => handleFormSubmit('công việc')} onCancel={() => setActiveModal(null)} />
        </Modal>

        <Modal 
          isOpen={activeModal === 'payment'} 
          onClose={() => setActiveModal(null)} 
          title="Ghi nhận thanh toán"
        >
          <AddPaymentForm onSubmit={() => handleFormSubmit('thanh toán')} onCancel={() => setActiveModal(null)} />
        </Modal>

        {/* Success Toast */}
        <Toast 
          isOpen={toast.open} 
          message={toast.message} 
          onClose={() => setToast({ ...toast, open: false })} 
        />
      </div>
    </ModalContext.Provider>
  );
}

export default App;
