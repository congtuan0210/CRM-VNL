import React, { useContext } from 'react';
import StatCard from '../components/StatCard';
import { SAMPLE_LEADS, SAMPLE_TASKS } from '../data/mockData';
import { ModalContext } from '../App';

const Dashboard = () => {
  const { setActiveModal } = useContext(ModalContext);
  // Format currency
  const formatVND = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold text-text-primary mb-1">Chào buổi sáng, Vĩnh Hưng</h2>
        <p className="text-text-secondary font-light">Dưới đây là thông tin tổng quan về hoạt động kinh doanh của bạn hôm nay.</p>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Doanh thu tháng" value="1.250.000.000 đ" icon="payments" trend={12} color="primary" />
        <StatCard title="Cơ hội đang mở" value="45" icon="track_changes" trend={-5} color="blue" />
        <StatCard title="Khách hàng mới" value="12" icon="group" trend={8} color="warning" />
        <StatCard title="Tỷ lệ chốt đơn" value="68%" icon="trending_up" trend={3} color="green" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Growth Chart (Mockup SVG) */}
        <div className="col-span-12 lg:col-span-8 glass-card p-8">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-xs uppercase tracking-widest font-bold text-text-secondary">Doanh thu 7 ngày qua</h4>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary"></span>
              <span className="text-[10px] text-text-secondary font-medium">Doanh số thực tế</span>
            </div>
          </div>
          <div className="h-[300px] w-full relative">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 700 300">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C89A3D" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#C89A3D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path 
                d="M0,250 Q100,200 200,220 T400,100 T700,50" 
                fill="none" 
                stroke="#C89A3D" 
                strokeWidth="4" 
                strokeLinecap="round"
              />
              <path 
                d="M0,250 Q100,200 200,220 T400,100 T700,50 L700,300 L0,300 Z" 
                fill="url(#gradient)"
              />
              <circle cx="200" cy="220" r="6" fill="#C89A3D" stroke="#fff" strokeWidth="2" />
              <circle cx="400" cy="100" r="6" fill="#C89A3D" stroke="#fff" strokeWidth="2" />
              <circle cx="700" cy="50" r="6" fill="#C89A3D" stroke="#fff" strokeWidth="2" />
            </svg>
            <div className="flex justify-between text-[10px] font-bold text-text-secondary/60 mt-4 px-2">
              <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
            </div>
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="col-span-12 lg:col-span-4 glass-card p-8 flex flex-col">
          <h4 className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-6">Công việc hôm nay</h4>
          <div className="space-y-4 flex-1">
            {SAMPLE_TASKS.slice(0, 3).map((task) => (
              <div key={task.id} className="flex items-center gap-4 p-4 rounded-xl border border-border-light bg-white/20 hover:bg-white/40 transition-all cursor-pointer group">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  task.priority === 'high' ? 'bg-red-50 text-red-500' : 'bg-primary/10 text-primary'
                }`}>
                  <span className="material-symbols-outlined text-sm">{task.priority === 'high' ? 'priority_high' : 'check'}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-primary line-clamp-1">{task.title}</p>
                  <p className="text-[10px] text-text-secondary">{task.lead_name}</p>
                </div>
                <span className="material-symbols-outlined ml-auto text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity">chevron_right</span>
              </div>
            ))}
          </div>
          <button 
            className="w-full mt-6 py-3 border border-dashed border-primary/30 text-primary text-xs font-bold rounded-xl hover:bg-primary/5 transition-all"
            onClick={() => setActiveModal('task')}
          >
            + THÊM CÔNG VIỆC MỚI
          </button>
        </div>
      </div>

      {/* Recent Opportunities Table */}
      <div className="glass-card p-8">
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-xs uppercase tracking-widest font-bold text-text-secondary">Cơ hội mới nhất</h4>
          <button className="text-xs font-bold text-primary hover:underline">Xem báo cáo chi tiết</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase tracking-wider text-text-secondary border-b border-border-light font-bold">
                <th className="pb-4">Khách hàng</th>
                <th className="pb-4">Phân khúc</th>
                <th className="pb-4">Sản phẩm quan tâm</th>
                <th className="pb-4">Giá trị dự kiến</th>
                <th className="pb-4">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {SAMPLE_LEADS.slice(0, 4).map((lead) => (
                <tr key={lead.id} className="border-b border-border-light/40 group hover:bg-primary/5 transition-all cursor-pointer">
                  <td className="py-5">
                    <p className="font-semibold text-text-primary">{lead.full_name}</p>
                    <p className="text-[10px] text-text-secondary font-light">{lead.company}</p>
                  </td>
                  <td className="py-5">
                    <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                      lead.segment === 'vip' ? 'bg-primary/20 text-primary' : 
                      lead.segment === 'agent' ? 'bg-blue-50 text-blue-500' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {lead.segment}
                    </span>
                  </td>
                  <td className="py-5">
                    <div className="flex gap-1 flex-wrap">
                      {lead.products.map(p => (
                        <span key={p} className="text-[9px] px-2 py-0.5 rounded-md bg-white border border-border-light text-text-secondary">
                          {p.replace('_nest', '')}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-5 font-bold text-text-primary">
                    {formatVND(lead.expected_value)}
                  </td>
                  <td className="py-5">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-primary">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                      {lead.status === 'won' ? 'Chốt đơn' : 'Đang xử lý'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
