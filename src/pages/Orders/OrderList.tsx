import React, { useState, useEffect } from 'react';
import { 
  Printer, Search, Filter, MoreHorizontal, 
  ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Loader
} from 'lucide-react';
import { apiFetch } from '../../utils/api'; // Import API
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

// --- TYPES & INTERFACES ---
// Khớp với cấu trúc dữ liệu trả về từ api.ts
interface Order {
  id: number | string;
  order_code: string;
  customer_name: string;
  date: string;
  total: number;
  payment_status: string;
  order_status: string;
  product_summary: string;
}

// --- HELPER COMPONENT: STATUS BADGE ---
const StatusBadge = ({ status, type }: { status: string; type: 'payment' | 'order' }) => {
  // Mapping từ giá trị API (thường là tiếng Anh) sang tiếng Việt hiển thị
  const mapStatus: Record<string, string> = {
    // Payment
    'Paid': 'Đã Thanh Toán', 
    'Pending': 'Chờ Xử Lý', 
    'Failed': 'Thất Bại',
    // Order
    'Delivered': 'Đã Giao', 
    'Processing': 'Đang Xử Lý', 
    'Shipped': 'Đang Giao', 
    'Cancelled': 'Đã Hủy'
  };
  
  const displayStatus = mapStatus[status] || status;
  
  let styles = "bg-gray-100 text-gray-600 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700";
  
  // Logic màu sắc - Điều chỉnh cho dịu mắt hơn
  if (type === 'payment') {
    if (status === 'Paid') styles = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800"; // Xanh ngọc
    if (status === 'Pending') styles = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800"; // Vàng hổ phách
    if (status === 'Failed') styles = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800"; // Đỏ hồng
  } else {
    if (status === 'Delivered') styles = "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800"; // Xanh dương
    if (status === 'Processing' || status === 'Shipped') styles = "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800"; // Tím chàm
    if (status === 'Cancelled') styles = "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"; // Xám đá
  }

  return (
    <span className={`px-3 py-1 rounded-md text-xs font-semibold border inline-flex items-center justify-center min-w-[110px] ${styles}`}>
      {displayStatus}
    </span>
  );
};

// --- MAIN PAGE COMPONENT ---
const OrderList = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);

  // 1. Fetch Data từ API
  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const data = await apiFetch('/orders');
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // 2. Logic Lọc & Sắp xếp
  const filteredOrders = orders.filter(o => 
    o.order_code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    o.product_summary?.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    if (sortOrder === 'asc') return a.total - b.total;
    if (sortOrder === 'desc') return b.total - a.total;
    return 0;
  });

  const handlePrint = () => window.print();

  // 3. Render Loading
  if (loading) return (
    <div className="h-[80vh] flex items-center justify-center">
      <Loader className="animate-spin text-blue-600 w-10 h-10" />
    </div>
  );

  return (
    <div className="space-y-6 font-sans text-[#232f3e] dark:text-gray-200">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold text-[#2B3674] dark:text-white tracking-tight">Danh Sách Đơn Hàng</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">Quản lý và theo dõi trạng thái các đơn hàng</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" icon={<Printer size={18} />} onClick={handlePrint}>
            In Danh Sách
          </Button>
          <div className="relative">
             {/* Nút Sắp xếp nhanh */}
             <button 
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="flex items-center px-4 py-2.5 bg-white dark:bg-dark-bg-secondary border border-gray-200 dark:border-dark-border rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-dark-bg-tertiary transition-colors shadow-sm"
             >
                <span className="mr-2">Giá: {sortOrder === 'asc' ? 'Thấp -> Cao' : sortOrder === 'desc' ? 'Cao -> Thấp' : 'Mặc định'}</span>
                {sortOrder === 'asc' ? <ArrowUp size={16} className="text-emerald-500"/> : <ArrowDown size={16} className="text-rose-500"/>}
             </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-dark-bg-secondary p-4 rounded-[20px] shadow-sm border border-gray-100 dark:border-dark-border no-print">
        <Input 
          label="" 
          placeholder="Tìm kiếm theo mã đơn, tên khách hàng..." 
          icon={Search} 
          value={searchTerm} 
          onChange={e => setSearchTerm(e.target.value)}
          className="max-w-md"
        />
      </div>

      {/* Main Table Card */}
      <div className="bg-white dark:bg-dark-bg-secondary rounded-[20px] shadow-sm border border-gray-100 dark:border-dark-border overflow-hidden card-print-style">
        
        {/* Header in (chỉ hiện khi in) */}
        <div className="hidden print:block p-4 mb-4 text-center border-b border-gray-200">
          <h1 className="text-2xl font-bold">BÁO CÁO DANH SÁCH ĐƠN HÀNG</h1>
          <p className="text-sm text-gray-500">Ngày in: {new Date().toLocaleDateString('vi-VN')}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#fafafa] dark:bg-dark-bg-tertiary border-b border-gray-100 dark:border-dark-border">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Mã Đơn</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Khách hàng</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sản phẩm</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Thanh toán</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-center">Trạng thái</th>
                <th 
                  className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right cursor-pointer hover:text-blue-600 transition-colors select-none"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  <div className="flex items-center justify-end gap-1">
                    Tổng tiền
                    <ArrowUpDown size={14} className="opacity-50" />
                  </div>
                </th>
                <th className="px-6 py-4 text-right no-print"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-dark-border">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-[#f2fcfd] dark:hover:bg-dark-bg-tertiary/50 transition-colors group">
                    <td className="px-6 py-5 align-middle">
                      <span className="font-bold text-[#4318FF] dark:text-[#7551FF] cursor-pointer hover:underline text-sm">
                        {o.order_code}
                      </span>
                    </td>
                    <td className="px-6 py-5 align-middle">
                      <div className="font-bold text-[#2B3674] dark:text-white text-sm">{o.customer_name}</div>
                      <div className="text-xs text-gray-400 mt-1">{o.date}</div>
                    </td>
                    <td className="px-6 py-5 align-middle">
                      <div className="text-sm text-gray-600 dark:text-gray-300 font-medium max-w-[250px] truncate" title={o.product_summary}>
                        {o.product_summary}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center align-middle">
                      <StatusBadge status={o.payment_status} type="payment" />
                    </td>
                    <td className="px-6 py-5 text-center align-middle">
                      <StatusBadge status={o.order_status} type="order" />
                    </td>
                    <td className="px-6 py-5 text-right align-middle">
                      <span className="font-bold text-[#2B3674] dark:text-white text-sm">
                        {o.total.toLocaleString()}đ
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right no-print align-middle">
                      <button className="text-gray-400 hover:text-[#4318FF] dark:text-gray-500 dark:hover:text-white p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700">
                        <MoreHorizontal size={20}/>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400 dark:text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <Search size={32} strokeWidth={1.5} className="opacity-20" />
                      <span>Không tìm thấy đơn hàng nào phù hợp</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Footer Pagination */}
        <div className="px-6 py-4 border-t border-gray-100 dark:border-dark-border flex justify-between items-center no-print bg-[#fafafa] dark:bg-dark-bg-tertiary">
           <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
             Hiển thị {filteredOrders.length} kết quả
           </span>
           <div className="flex gap-2">
              <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 hover:bg-white dark:hover:bg-gray-700 transition-colors" disabled>
                <ChevronRight size={16} className="rotate-180"/>
              </button>
              <button className="px-3 py-1 bg-[#4318FF] text-white rounded-lg shadow-sm text-sm font-bold">
                1
              </button>
              <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors">
                <ChevronRight size={16}/>
              </button>
           </div>
        </div>
      </div>

    </div>
  );
};

export default OrderList;