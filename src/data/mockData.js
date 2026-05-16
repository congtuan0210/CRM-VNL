export const SAMPLE_LEADS = [
  {
    id: '1',
    full_name: 'Nguyễn Thùy Linh',
    company: 'TNHH Thực Phẩm Hương Việt',
    segment: 'agent',
    products: ['refined_nest', 'cooked_nest'],
    expected_value: 280000000,
    phone: '0901234567',
    email: 'linh.nguyen@huongviet.vn',
    status: 'negotiating'
  },
  {
    id: '2',
    full_name: 'Trần Minh Quân',
    company: 'CP TM & DV An Phát',
    segment: 'agent',
    products: ['raw_nest', 'refined_nest'],
    expected_value: 450000000,
    phone: '0912345678',
    email: 'quan.tran@anphat.com',
    status: 'quoted'
  },
  {
    id: '3',
    full_name: 'Lê Bảo Anh',
    company: 'Cá nhân',
    segment: 'vip',
    products: ['cooked_nest', 'refined_nest'],
    expected_value: 65000000,
    phone: '0987654321',
    email: 'baoanh.le@gmail.com',
    status: 'consulting'
  },
  {
    id: '4',
    full_name: 'Phạm Ngọc Hưng',
    company: 'TNHH Du Lịch & Sự Kiện Sài Gòn Event',
    segment: 'agent',
    products: ['cooked_nest', 'refined_nest'],
    expected_value: 320000000,
    phone: '0933445566',
    email: 'hung.pham@saigonevent.vn',
    status: 'won'
  },
  {
    id: '5',
    full_name: 'Vũ Thu Trang',
    company: 'Đặc sản Miền Trung An Nhiên',
    segment: 'agent',
    products: ['raw_nest', 'cooked_nest'],
    expected_value: 210000000,
    phone: '0944556677',
    email: 'trang.vu@annhien.vn',
    status: 'new'
  },
  {
    id: '6',
    full_name: 'Đặng Quốc Khánh',
    company: 'Cá nhân',
    segment: 'retail',
    products: ['cooked_nest', 'refined_nest'],
    expected_value: 35000000,
    phone: '0955667788',
    email: 'khanh.dang@hotmail.com',
    status: 'won'
  }
];

export const SAMPLE_TASKS = [
  {
    id: 't1',
    title: 'Gọi tư vấn gói đại lý Hương Việt',
    lead_name: 'Nguyễn Thùy Linh',
    priority: 'high',
    due_date: '2026-05-18T16:00:00',
    status: 'todo'
  },
  {
    id: 't2',
    title: 'Gửi báo giá combo quà tặng cho Sài Gòn Event',
    lead_name: 'Phạm Ngọc Hưng',
    priority: 'high',
    due_date: '2026-05-19T11:00:00',
    status: 'todo'
  },
  {
    id: 't3',
    title: 'Hẹn gặp thử sản phẩm tại cửa hàng An Nhiên',
    lead_name: 'Vũ Thu Trang',
    priority: 'medium',
    due_date: '2026-05-21T15:00:00',
    status: 'in_progress'
  },
  {
    id: 't4',
    title: 'Gọi chăm sóc đơn lặp lại tháng 6 cho anh Khánh',
    lead_name: 'Đặng Quốc Khánh',
    priority: 'medium',
    due_date: '2026-05-25T10:00:00',
    status: 'todo'
  },
  {
    id: 't5',
    title: 'Gửi catalog sản phẩm mới và chương trình ưu đãi VIP cho chị Bảo Anh',
    lead_name: 'Lê Bảo Anh',
    priority: 'low',
    due_date: '2026-05-22T09:00:00',
    status: 'todo'
  }
];

export const PIPELINE_STAGES = [
  { id: 'new', name: 'Mới', color: '#355f99' },
  { id: 'consulting', name: 'Đang tư vấn', color: '#7b5800' },
  { id: 'quoted', name: 'Gửi báo giá', color: '#C89A3D' },
  { id: 'negotiating', name: 'Đàm phán', color: '#D96C3F' },
  { id: 'won', name: 'Chốt đơn', color: '#16a34a' },
  { id: 'lost', name: 'Thất bại', color: '#ba1a1a' }
];
