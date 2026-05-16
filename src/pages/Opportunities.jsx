import React, { useContext } from 'react';
import { SAMPLE_LEADS, PIPELINE_STAGES } from '../data/mockData';
import { motion } from 'framer-motion';
import { ModalContext } from '../App';

const KanbanCard = ({ lead }) => {
  const formatVND = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card !rounded-xl p-4 mb-3 border-l-4 border-l-primary cursor-grab active:cursor-grabbing hover:shadow-lg transition-shadow"
    >
      <p className="text-xs font-bold text-text-primary mb-1 line-clamp-1">{lead.full_name}</p>
      <p className="text-[10px] text-text-secondary mb-3 opacity-70">{lead.company}</p>
      
      <div className="flex justify-between items-end">
        <span className="text-xs font-bold text-primary">{formatVND(lead.expected_value)}</span>
        <div className="flex -space-x-2">
          <div className="w-5 h-5 rounded-full border border-white bg-slate-200 overflow-hidden">
            <img src={`https://ui-avatars.com/api/?name=${lead.full_name}&background=random`} alt="Owner" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Opportunities = () => {
  const { setActiveModal } = useContext(ModalContext);

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Cơ hội bán hàng</h2>
          <p className="text-sm text-text-secondary font-light">Quản lý quy trình chốt đơn của đội ngũ Sales.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-white/50 border border-border-light rounded-full px-4 py-2">
            <span className="material-symbols-outlined text-sm text-text-secondary">filter_list</span>
            <select className="bg-transparent text-xs font-bold text-text-primary outline-none">
              <option>Tất cả nhân viên</option>
              <option>Admin Vĩnh Hưng</option>
            </select>
          </div>
          <button 
            className="btn-primary flex items-center gap-2"
            onClick={() => setActiveModal('opportunity')}
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Thêm cơ hội
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
        {PIPELINE_STAGES.map((stage) => {
          const leadsInStage = SAMPLE_LEADS.filter(l => l.status === stage.id);
          
          return (
            <div key={stage.id} className="min-w-[280px] w-[280px] flex flex-col">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stage.color }}></div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-text-primary">{stage.name}</h3>
                </div>
                <span className="text-[10px] font-bold bg-white/50 border border-border-light px-2 py-0.5 rounded-full text-text-secondary">
                  {leadsInStage.length}
                </span>
              </div>
              
              <div className="flex-1 bg-white/10 rounded-2xl p-2 border border-border-light/20 overflow-y-auto">
                {leadsInStage.map(lead => (
                  <KanbanCard key={lead.id} lead={lead} />
                ))}
                
                {leadsInStage.length === 0 && (
                  <div className="h-full flex items-center justify-center p-8 text-center border-2 border-dashed border-border-light/20 rounded-xl">
                    <p className="text-[10px] text-text-secondary opacity-40 italic">Chưa có dữ liệu</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Opportunities;
