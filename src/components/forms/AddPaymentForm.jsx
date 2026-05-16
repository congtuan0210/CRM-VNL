import React from 'react';

const AddPaymentForm = ({ onSubmit, onCancel }) => {
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <div className="space-y-1">
        <label className="text-[10px] font-bold text-text-secondary uppercase">Khách hàng</label>
        <select className="input-field !py-2 bg-white" required>
          <option value="">Chọn khách hàng...</option>
          <option>Nguyễn Thùy Linh</option>
          <option>Trần Minh Quân</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Số tiền (VND)</label>
          <input type="number" className="input-field !py-2" placeholder="0" required />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Ngày thanh toán</label>
          <input type="date" className="input-field !py-2" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Phương thức</label>
          <select className="input-field !py-2 bg-white">
            <option value="bank">Chuyển khoản</option>
            <option value="cash">Tiền mặt</option>
            <option value="cod">COD</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-text-secondary uppercase">Trạng thái</label>
          <select className="input-field !py-2 bg-white">
            <option value="paid">Đã thanh toán</option>
            <option value="pending">Chờ xử lý</option>
          </select>
        </div>
      </div>

      <div className="pt-4 flex gap-3">
        <button type="button" onClick={onCancel} className="btn-secondary flex-1 !py-2">Hủy bỏ</button>
        <button type="submit" className="btn-primary flex-1 !py-2">Ghi nhận</button>
      </div>
    </form>
  );
};

export default AddPaymentForm;
