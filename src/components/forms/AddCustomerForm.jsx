import React from 'react';

const AddCustomerForm = ({ onSubmit, onCancel }) => {
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Họ và tên</label>
          <input type="text" className="input-field !py-2" placeholder="Ví dụ: Nguyễn Văn A" required />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Số điện thoại</label>
          <input type="text" className="input-field !py-2" placeholder="090..." required />
        </div>
      </div>
      
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Email</label>
        <input type="email" className="input-field !py-2" placeholder="email@example.com" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Phân khúc</label>
          <select className="input-field !py-2 bg-white">
            <option value="retail">Khách lẻ</option>
            <option value="agent">Đại lý</option>
            <option value="vip">VIP</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Sản phẩm quan tâm</label>
          <select className="input-field !py-2 bg-white">
            <option value="raw">Yến thô</option>
            <option value="cooked">Yến chưng</option>
            <option value="refined">Yến tinh chế</option>
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Địa chỉ</label>
        <textarea className="input-field !py-2 h-20 resize-none" placeholder="Nhập địa chỉ khách hàng..."></textarea>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1 !py-2">Hủy bỏ</button>
        <button type="submit" className="btn-primary flex-1 !py-2">Tạo khách hàng</button>
      </div>
    </form>
  );
};

export default AddCustomerForm;
