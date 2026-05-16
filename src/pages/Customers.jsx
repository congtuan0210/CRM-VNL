import React, { useState, useContext } from 'react';
import { SAMPLE_LEADS } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { ModalContext } from '../App';

const Customers = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { setActiveModal } = useContext(ModalContext);

  const formatVND = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const filteredLeads = SAMPLE_LEADS.filter(lead => 
    lead.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.phone.includes(searchTerm)
  );

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Danh sách khách hàng</h2>
          <p className="text-sm text-text-secondary font-light">Quản lý hồ sơ và lịch sử tương tác khách hàng.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2 !px-4 !py-2 text-xs">
            <span className="material-symbols-outlined text-sm">upload</span>
            Nhập CSV
          </button>
          <button className="btn-secondary flex items-center gap-2 !px-4 !py-2 text-xs">
            <span className="material-symbols-outlined text-sm">download</span>
            Xuất CSV
          </button>
          <button 
            className="btn-primary flex items-center gap-2 !px-4 !py-2 text-xs"
            onClick={() => setActiveModal('customer')}
          >
            <span className="material-symbols-outlined text-sm">person_add</span>
            Thêm khách hàng
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-border-light bg-white/30 flex justify-between items-center">
          <div className="relative w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary text-sm">search</span>
            <input 
              type="text" 
              placeholder="Tìm theo tên, SĐT, công ty..." 
              className="w-full bg-white border border-border-light rounded-lg pl-10 pr-4 py-2 text-xs outline-none focus:border-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {['Tất cả', 'VIP', 'Đại lý', 'Khách lẻ'].map(tab => (
              <button key={tab} className="px-4 py-2 text-xs font-bold text-text-secondary hover:text-primary transition-colors">
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border-light font-bold bg-slate-50/50">
                <th className="px-6 py-4">Tên khách hàng</th>
                <th className="px-6 py-4">Phân khúc</th>
                <th className="px-6 py-4">Sản phẩm quan tâm</th>
                <th className="px-6 py-4">Người phụ trách</th>
                <th className="px-6 py-4">Giá trị đơn hàng</th>
                <th className="px-6 py-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredLeads.map((lead) => (
                <tr 
                  key={lead.id} 
                  className="border-b border-border-light/40 hover:bg-primary/5 transition-all cursor-pointer"
                  onClick={() => setSelectedCustomer(lead)}
                >
                  <td className="px-6 py-5">
                    <p className="font-semibold text-text-primary">{lead.full_name}</p>
                    <p className="text-[10px] text-text-secondary font-light">{lead.email}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                      lead.segment === 'vip' ? 'bg-primary/20 text-primary' : 
                      lead.segment === 'agent' ? 'bg-blue-50 text-blue-500' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lead.segment}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-1 flex-wrap">
                      {lead.products.map(p => (
                        <span key={p} className="text-[9px] px-2 py-0.5 rounded-md bg-white border border-border-light text-text-secondary">
                          {p.replace('_nest', '')}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                      <span className="text-xs">Admin Vĩnh Hưng</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-text-primary">
                    {formatVND(lead.expected_value)}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-white hover:text-primary transition-all">
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-white hover:text-warning transition-all">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Detail Panel */}
      <AnimatePresence>
        {selectedCustomer && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCustomer(null)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-screen w-full max-w-md bg-white shadow-2xl z-[70] p-8 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8">
                <button 
                  onClick={() => setSelectedCustomer(null)}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
                <div className="flex gap-2">
                  <button className="btn-primary !px-4 !py-2 text-xs">Chỉnh sửa</button>
                </div>
              </div>

              <div className="text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-primary">
                  {selectedCustomer.full_name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-text-primary">{selectedCustomer.full_name}</h3>
                <p className="text-sm text-text-secondary">{selectedCustomer.company}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase">{selectedCustomer.segment}</span>
                  <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-[10px] font-bold uppercase">Active</span>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">Thông tin liên hệ</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-text-secondary">phone</span>
                      <span>{selectedCustomer.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-text-secondary">mail</span>
                      <span>{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-text-secondary">location_on</span>
                      <span>TP. Hồ Chí Minh, Việt Nam</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">Sản phẩm quan tâm</h4>
                  <div className="flex gap-2 flex-wrap">
                    {selectedCustomer.products.map(p => (
                      <span key={p} className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs">
                        {p === 'raw_nest' ? 'Yến thô' : p === 'cooked_nest' ? 'Yến chưng' : 'Yến tinh chế'}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">Lịch sử hoạt động</h4>
                  <div className="border-l-2 border-primary/20 ml-2 pl-6 space-y-6 relative">
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white"></div>
                      <p className="text-xs font-bold">Tạo cơ hội mới</p>
                      <p className="text-[10px] text-text-secondary">16/05/2026 - Admin Vĩnh Hưng</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-slate-300 border-2 border-white"></div>
                      <p className="text-xs font-bold">Gửi báo giá qua Email</p>
                      <p className="text-[10px] text-text-secondary">15/05/2026 - Hệ thống</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Customers;
