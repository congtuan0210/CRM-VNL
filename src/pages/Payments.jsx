import React, { useContext } from 'react';
import { ModalContext } from '../App';

const Payments = () => {
  const { setActiveModal } = useContext(ModalContext);
  const formatVND = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  const mockPayments = [
    { id: 'p1', customer: 'Nguyễn Thùy Linh', amount: 50000000, date: '2026-05-15', status: 'paid', method: 'Chuyển khoản' },
    { id: 'p2', customer: 'Phạm Ngọc Hưng', amount: 120000000, date: '2026-05-14', status: 'paid', method: 'Chuyển khoản' },
    { id: 'p3', customer: 'Đặng Quốc Khánh', amount: 35000000, date: '2026-05-10', status: 'paid', method: 'Tiền mặt' },
    { id: 'p4', customer: 'Trần Minh Quân', amount: 150000000, date: '2026-05-08', status: 'pending', method: 'Chuyển khoản' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Quản lý thanh toán</h2>
          <p className="text-sm text-text-secondary font-light">Theo dõi dòng tiền và trạng thái thanh toán đơn hàng.</p>
        </div>
        <button 
          className="btn-primary flex items-center gap-2"
          onClick={() => setActiveModal('payment')}
        >
          <span className="material-symbols-outlined text-sm">add_card</span>
          Ghi nhận thanh toán
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-b-4 border-b-green-500">
          <p className="text-[10px] uppercase tracking-widest text-text-secondary font-bold mb-1">Tổng đã thu</p>
          <h3 className="text-2xl font-bold text-text-primary">{formatVND(205000000)}</h3>
        </div>
        <div className="glass-card p-6 border-b-4 border-b-warning">
          <p className="text-[10px] uppercase tracking-widest text-text-secondary font-bold mb-1">Đang chờ (Pending)</p>
          <h3 className="text-2xl font-bold text-text-primary">{formatVND(150000000)}</h3>
        </div>
        <div className="glass-card p-6 border-b-4 border-b-blue-500">
          <p className="text-[10px] uppercase tracking-widest text-text-secondary font-bold mb-1">Dự kiến thu tháng này</p>
          <h3 className="text-2xl font-bold text-text-primary">{formatVND(500000000)}</h3>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border-light font-bold bg-slate-50/50">
              <th className="px-6 py-4">Khách hàng</th>
              <th className="px-6 py-4">Số tiền</th>
              <th className="px-6 py-4">Ngày ghi nhận</th>
              <th className="px-6 py-4">Phương thức</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4">Thao tác</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {mockPayments.map((p) => (
              <tr key={p.id} className="border-b border-border-light/40 hover:bg-primary/5 transition-all">
                <td className="px-6 py-5 font-semibold text-text-primary">{p.customer}</td>
                <td className="px-6 py-5 font-bold text-primary">{formatVND(p.amount)}</td>
                <td className="px-6 py-5 text-text-secondary">{p.date}</td>
                <td className="px-6 py-5">
                  <span className="text-xs px-2 py-1 bg-slate-100 rounded text-text-secondary">{p.method}</span>
                </td>
                <td className="px-6 py-5">
                  <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase ${
                    p.status === 'paid' ? 'bg-green-100 text-green-600' : 'bg-warning/10 text-warning'
                  }`}>
                    {p.status === 'paid' ? 'Đã thu' : 'Chờ xử lý'}
                  </span>
                </td>
                <td className="px-6 py-5">
                   <button className="text-primary hover:underline text-xs font-bold">Xem hóa đơn</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
