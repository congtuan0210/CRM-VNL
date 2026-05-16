import React from 'react';

const AddOpportunityForm = ({ onSubmit, onCancel }) => {
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Tiêu đề cơ hội</label>
        <input type="text" className="input-field !py-2" placeholder="Ví dụ: Đơn hàng đại lý miền Bắc" required />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Khách hàng</label>
        <select className="input-field !py-2 bg-white">
          <option>Chọn khách hàng...</option>
          <option>Nguyễn Thùy Linh</option>
          <option>Trần Minh Quân</option>
          <option>Lê Bảo Anh</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Giá trị dự kiến (VND)</label>
          <input type="number" className="input-field !py-2" placeholder="0" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Ngày dự kiến chốt</label>
          <input type="date" className="input-field !py-2" />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Ghi chú</label>
        <textarea className="input-field !py-2 h-20 resize-none" placeholder="Thông tin thêm về cơ hội..."></textarea>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1 !py-2">Hủy bỏ</button>
        <button type="submit" className="btn-primary flex-1 !py-2">Tạo cơ hội</button>
      </div>
    </form>
  );
};

export default AddOpportunityForm;
