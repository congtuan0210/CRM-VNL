import React from 'react';

const AddTaskForm = ({ onSubmit, onCancel }) => {
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Tên công việc</label>
        <input type="text" className="input-field !py-2" placeholder="Ví dụ: Gọi điện báo giá" required />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Hạn chót</label>
          <input type="datetime-local" className="input-field !py-2" required />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Độ ưu tiên</label>
          <select className="input-field !py-2 bg-white">
            <option value="low">Thấp</option>
            <option value="medium">Trung bình</option>
            <option value="high">Cao</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Liên kết khách hàng</label>
        <select className="input-field !py-2 bg-white">
          <option>Không liên kết</option>
          <option>Nguyễn Thùy Linh</option>
          <option>Trần Minh Quân</option>
        </select>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1 !py-2">Hủy bỏ</button>
        <button type="submit" className="btn-primary flex-1 !py-2">Tạo công việc</button>
      </div>
    </form>
  );
};

export default AddTaskForm;
