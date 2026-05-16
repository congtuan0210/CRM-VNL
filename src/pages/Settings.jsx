import React from 'react';

const Settings = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Cài đặt hệ thống</h2>
        <p className="text-sm text-text-secondary font-light">Quản lý tài khoản, phân quyền và cấu hình CRM.</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-2">
          {['Hồ sơ cá nhân', 'Thành viên & Nhóm', 'Quy trình bán hàng', 'Danh mục sản phẩm', 'Thông báo'].map((item, idx) => (
            <button 
              key={item} 
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                idx === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-secondary hover:bg-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center gap-6 pb-6 border-b border-border-light">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary border border-primary/20">
                AD
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary">Admin Vĩnh Hưng</h3>
                <p className="text-sm text-text-secondary">admin@vinhhung.vn</p>
                <button className="mt-2 text-xs font-bold text-primary hover:underline">Thay đổi ảnh đại diện</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Họ và tên</label>
                <input type="text" className="input-field" defaultValue="Admin Vĩnh Hưng" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Email</label>
                <input type="email" className="input-field" defaultValue="admin@vinhhung.vn" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Số điện thoại</label>
                <input type="text" className="input-field" defaultValue="0988888888" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Vai trò</label>
                <select className="input-field bg-white">
                  <option>Quản trị viên (Admin)</option>
                  <option>Trưởng nhóm</option>
                  <option>Nhân viên Sales</option>
                </select>
              </div>
            </div>

            <div className="pt-6 border-t border-border-light flex justify-end gap-3">
              <button className="btn-secondary !py-2 text-sm">Hủy bỏ</button>
              <button className="btn-primary !py-2 text-sm">Lưu thay đổi</button>
            </div>
          </div>

          <div className="glass-card p-8 border-l-4 border-l-warning">
            <h4 className="text-sm font-bold text-text-primary mb-2">Bảo mật tài khoản</h4>
            <p className="text-xs text-text-secondary mb-4">Bạn nên thay đổi mật khẩu định kỳ 3 tháng một lần để đảm bảo an toàn cho dữ liệu khách hàng.</p>
            <button className="text-xs font-bold text-warning border border-warning/30 px-4 py-2 rounded-lg hover:bg-warning/5 transition-all">
              Đổi mật khẩu ngay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
