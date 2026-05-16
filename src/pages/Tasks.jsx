import React, { useContext } from 'react';
import { SAMPLE_TASKS } from '../data/mockData';
import { ModalContext } from '../App';

const Tasks = () => {
  const { setActiveModal } = useContext(ModalContext);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-600 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'low': return 'bg-green-100 text-green-600 border-green-200';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Quản lý công việc</h2>
          <p className="text-sm text-text-secondary font-light">Danh sách các đầu việc cần xử lý trong ngày.</p>
        </div>
        <button 
          className="btn-primary flex items-center gap-2"
          onClick={() => setActiveModal('task')}
        >
          <span className="material-symbols-outlined text-sm">add_task</span>
          Thêm công việc
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Filters */}
        <div className="col-span-12 lg:col-span-3 space-y-4">
          <div className="glass-card p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">Trạng thái</h4>
            <div className="space-y-2">
              {['Tất cả', 'Chưa xong', 'Đang làm', 'Hoàn thành', 'Quá hạn'].map(status => (
                <label key={status} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-border-light text-primary focus:ring-primary/20" />
                  <span className="text-sm text-text-secondary group-hover:text-primary transition-colors">{status}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">Độ ưu tiên</h4>
            <div className="space-y-2">
              {['Cao', 'Trung bình', 'Thấp'].map(p => (
                <label key={p} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-border-light text-primary focus:ring-primary/20" />
                  <span className="text-sm text-text-secondary group-hover:text-primary transition-colors">{p}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="col-span-12 lg:col-span-9 space-y-4">
          <div className="flex gap-4 mb-4">
            {['Hôm nay', 'Tuần này', 'Đã xong'].map((tab, idx) => (
              <button 
                key={tab} 
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  idx === 0 ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:bg-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {SAMPLE_TASKS.map(task => (
              <div key={task.id} className="glass-card !rounded-xl p-5 flex items-center gap-6 group hover:border-primary/40 transition-all">
                <button className="w-6 h-6 rounded-full border-2 border-border-light flex items-center justify-center hover:border-primary hover:bg-primary/10 transition-all group-hover:border-primary">
                  <span className="material-symbols-outlined text-[14px] opacity-0 group-hover:opacity-100 text-primary">check</span>
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h5 className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">{task.title}</h5>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-text-secondary">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">person</span>
                      {task.lead_name}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">calendar_today</span>
                      {new Date(task.due_date).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-white hover:text-primary transition-all">
                    <span className="material-symbols-outlined text-lg">edit</span>
                  </button>
                  <button className="w-8 h-8 rounded-lg flex items-center justify-center text-text-secondary hover:bg-white hover:text-warning transition-all">
                    <span className="material-symbols-outlined text-lg">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
