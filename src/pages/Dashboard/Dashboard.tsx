import React, { useState, useMemo } from 'react';
import { 
  DollarSign, Package, ShoppingBag, Users, 
  Printer, TrendingUp, TrendingDown, Target, Activity
} from 'lucide-react';
// Tách LucideIcon ra thành import type riêng biệt
import type { LucideIcon } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import Button from '../../components/common/Button';

// --- MOCK DATA ---
const DATA_REVENUE = [
  { name: 'T2', TrucTuyen: 4000000, TaiQuay: 2400000 },
  { name: 'T3', TrucTuyen: 3000000, TaiQuay: 1398000 },
  { name: 'T4', TrucTuyen: 2000000, TaiQuay: 9800000 },
  { name: 'T5', TrucTuyen: 2780000, TaiQuay: 3908000 },
  { name: 'T6', TrucTuyen: 1890000, TaiQuay: 4800000 },
  { name: 'T7', TrucTuyen: 2390000, TaiQuay: 3800000 },
  { name: 'CN', TrucTuyen: 3490000, TaiQuay: 4300000 },
];

const DATA_VISITORS = [
  { name: 'Th1', KhachCu: 40, KhachMoi: 24 },
  { name: 'Th2', KhachCu: 30, KhachMoi: 13 },
  { name: 'Th3', KhachCu: 20, KhachMoi: 98 },
  { name: 'Th4', KhachCu: 27, KhachMoi: 39 },
  { name: 'Th5', KhachCu: 18, KhachMoi: 48 },
  { name: 'Th6', KhachCu: 23, KhachMoi: 38 },
  { name: 'Th7', KhachCu: 34, KhachMoi: 43 },
  { name: 'Th8', KhachCu: 40, KhachMoi: 24 },
  { name: 'Th9', KhachCu: 30, KhachMoi: 13 },
  { name: 'Th10', KhachCu: 20, KhachMoi: 98 },
  { name: 'Th11', KhachCu: 27, KhachMoi: 39 },
  { name: 'Th12', KhachCu: 18, KhachMoi: 48 },
];

const TOP_PRODUCTS = [
  { name: "Bộ Decor Nhà Cửa", popularity: 85, sales: 4500, color: "#4318FF", darkColor: "#00E5FF" },
  { name: "Búp Bê Disney", popularity: 65, sales: 3200, color: "#05CD99", darkColor: "#05CD99" },
  { name: "Thiết Bị Phòng Tắm", popularity: 45, sales: 2100, color: "#8B5CF6", darkColor: "#7B61FF" },
  { name: "Apple Watch SE", popularity: 30, sales: 1500, color: "#FFCE20", darkColor: "#FFB547" },
];

// Dữ liệu cho biểu đồ Target & Revenue (Đa dạng thời gian)
const DATA_TARGET_SETS = {
  Day: [
    { name: '0h', MucTieu: 500000, ThucTe: 200000, DonHang: 2, KhachMoi: 1 },
    { name: '4h', MucTieu: 500000, ThucTe: 150000, DonHang: 1, KhachMoi: 0 },
    { name: '8h', MucTieu: 2000000, ThucTe: 2500000, DonHang: 15, KhachMoi: 5 },
    { name: '12h', MucTieu: 3000000, ThucTe: 3200000, DonHang: 25, KhachMoi: 8 },
    { name: '16h', MucTieu: 3000000, ThucTe: 2800000, DonHang: 20, KhachMoi: 6 },
    { name: '20h', MucTieu: 4000000, ThucTe: 4500000, DonHang: 35, KhachMoi: 12 },
  ],
  Week: [
    { name: 'T2', MucTieu: 5000000, ThucTe: 4200000, DonHang: 40, KhachMoi: 10 },
    { name: 'T3', MucTieu: 5000000, ThucTe: 3800000, DonHang: 35, KhachMoi: 8 },
    { name: 'T4', MucTieu: 5000000, ThucTe: 6500000, DonHang: 60, KhachMoi: 15 },
    { name: 'T5', MucTieu: 5000000, ThucTe: 4900000, DonHang: 45, KhachMoi: 12 },
    { name: 'T6', MucTieu: 7000000, ThucTe: 6800000, DonHang: 65, KhachMoi: 18 },
    { name: 'T7', MucTieu: 8000000, ThucTe: 7200000, DonHang: 70, KhachMoi: 20 },
    { name: 'CN', MucTieu: 8000000, ThucTe: 9100000, DonHang: 85, KhachMoi: 25 },
  ],
  Month: [
    { name: 'Tuần 1', MucTieu: 20000000, ThucTe: 25000000, DonHang: 250, KhachMoi: 60 },
    { name: 'Tuần 2', MucTieu: 25000000, ThucTe: 22000000, DonHang: 220, KhachMoi: 50 },
    { name: 'Tuần 3', MucTieu: 25000000, ThucTe: 28000000, DonHang: 280, KhachMoi: 70 },
    { name: 'Tuần 4', MucTieu: 30000000, ThucTe: 35000000, DonHang: 350, KhachMoi: 90 },
  ],
  Year: [
    { name: 'Q1', MucTieu: 150000000, ThucTe: 140000000, DonHang: 1200, KhachMoi: 300 },
    { name: 'Q2', MucTieu: 180000000, ThucTe: 195000000, DonHang: 1800, KhachMoi: 450 },
    { name: 'Q3', MucTieu: 200000000, ThucTe: 180000000, DonHang: 1600, KhachMoi: 400 },
    { name: 'Q4', MucTieu: 250000000, ThucTe: 280000000, DonHang: 2500, KhachMoi: 600 },
  ]
};

// Dữ liệu trạng thái đơn hàng theo thời gian
const DATA_ORDER_STATUS = {
  Day: [
    { name: 'Thành công', value: 75, color: '#05CD99' }, 
    { name: 'Đang xử lý', value: 15, color: '#FFCE20' },  
    { name: 'Hủy/Hoàn', value: 10, color: '#EE5D50' },
  ],
  Week: [
    { name: 'Thành công', value: 280, color: '#05CD99' }, 
    { name: 'Đang xử lý', value: 45, color: '#FFCE20' },  
    { name: 'Hủy/Hoàn', value: 25, color: '#EE5D50' },
  ],
  Month: [
    { name: 'Thành công', value: 950, color: '#05CD99' }, 
    { name: 'Đang xử lý', value: 80, color: '#FFCE20' },  
    { name: 'Hủy/Hoàn', value: 70, color: '#EE5D50' },
  ],
  Year: [
    { name: 'Thành công', value: 6500, color: '#05CD99' }, 
    { name: 'Đang xử lý', value: 200, color: '#FFCE20' },  
    { name: 'Hủy/Hoàn', value: 400, color: '#EE5D50' },
  ]
};

interface StatCardProps {
  title: string;
  value: string;
  sub: string;
  icon: LucideIcon;
  iconColor: string;
  darkIconColor: string;
  bgIcon: string;
  darkBgIcon: string;
  trend: 'up' | 'down';
}

// 1. Stat Card Component
const StatCard = ({ title, value, sub, icon: Icon, iconColor, darkIconColor, bgIcon, darkBgIcon, trend }: StatCardProps) => (
  <div className="bg-white dark:bg-dark-bg-secondary p-5 rounded-[20px] shadow-sm dark:shadow-card-dark border border-gray-100 dark:border-dark-border hover:shadow-lg dark:hover:shadow-neon-blue/20 transition-all duration-300 card-print-style">
    <div className="flex flex-col h-full justify-between">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${bgIcon} dark:${darkBgIcon}`}>
        <Icon size={24} style={{ color: iconColor }} className="dark:hidden" />
        <Icon size={24} style={{ color: darkIconColor }} className="hidden dark:block" />
      </div>
      <div>
        <h4 className="text-2xl font-bold text-[#2B3674] dark:text-dark-text-primary mb-1">{value}</h4>
        <p className="text-sm font-medium text-gray-500 dark:text-dark-text-secondary">{title}</p>
        <div className="flex items-center gap-1 mt-1">
          {trend === 'up' ? <TrendingUp size={14} className="text-green-500" /> : <TrendingDown size={14} className="text-red-500" />}
          <p className={`text-xs font-bold ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>{sub}</p>
        </div>
      </div>
    </div>
  </div>
);

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

const formatShortCurrency = (value: number) => {
  if (value >= 1000000000) return `${(value / 1000000000).toFixed(1)}B`;
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
  return value.toString();
};

const Dashboard = () => {
  const [key, setKey] = useState(0);
  const [timeFilter, setTimeFilter] = useState('Month'); // Bộ lọc chính cho toàn trang (nếu cần)
  const [targetTimeFilter, setTargetTimeFilter] = useState<'Day' | 'Week' | 'Month' | 'Year'>('Week'); // Bộ lọc riêng cho Target Chart

  // Tính toán dữ liệu tổng hợp dựa trên targetTimeFilter
  const aggregatedData = useMemo(() => {
    const currentData = DATA_TARGET_SETS[targetTimeFilter];
    const currentStatusData = DATA_ORDER_STATUS[targetTimeFilter];
    
    // Tính tổng cho các chỉ số
    const totalTarget = currentData.reduce((acc, item) => acc + item.MucTieu, 0);
    const totalActual = currentData.reduce((acc, item) => acc + item.ThucTe, 0);
    const totalOrders = currentData.reduce((acc, item) => acc + item.DonHang, 0);
    const totalNewCustomers = currentData.reduce((acc, item) => acc + item.KhachMoi, 0);
    
    const percentAchieved = totalTarget > 0 ? (totalActual / totalTarget) * 100 : 0;
    
    return { 
      totalTarget, 
      totalActual, 
      totalOrders, 
      totalNewCustomers,
      percentAchieved,
      statusData: currentStatusData
    };
  }, [targetTimeFilter]);

  // Re-render chart khi đổi theme để cập nhật màu sắc
  React.useEffect(() => {
    const observer = new MutationObserver(() => setKey(prev => prev + 1));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const isDark = document.documentElement.classList.contains('dark');

  const handlePrint = () => window.print();

  return (
    <div className="space-y-6" key={key}>
      
      <div className="flex justify-between items-center no-print">
        <div>
          <h2 className="text-2xl font-bold text-[#2B3674] dark:text-dark-text-primary">Tổng quan</h2>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary mt-1">Theo dõi các chỉ số hiệu suất chính</p>
        </div>
        
        <div className="flex gap-3">
          <Button variant="neon" icon={<Printer size={18} />} onClick={handlePrint}>
            In Báo Cáo
          </Button>

          {/* Time Filter Tabs (Main) */}
          <div className="bg-white dark:bg-dark-bg-secondary border border-gray-100 dark:border-dark-border rounded-lg p-1 flex text-xs font-bold">
            {[
              { key: 'Day', label: 'Ngày' },
              { key: 'Week', label: 'Tuần' },
              { key: 'Month', label: 'Tháng' },
              { key: 'Year', label: 'Năm' }
            ].map((range) => (
              <button 
                  key={range.key} 
                  onClick={() => setTimeFilter(range.key)}
                  className={`px-4 py-2 rounded-md transition-colors ${timeFilter === range.key ? 'bg-[#4318FF] dark:bg-dark-neon-blue text-white dark:text-dark-bg-primary shadow-md dark:shadow-neon-blue' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-bg-tertiary dark:text-dark-text-secondary'}`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 1. TOP STATS (Dữ liệu thay đổi theo targetTimeFilter) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard 
          title="Tổng Doanh Thu Thực Tế" 
          value={formatShortCurrency(aggregatedData.totalActual)} 
          sub={`${aggregatedData.percentAchieved.toFixed(1)}% Mục Tiêu`} 
          trend={aggregatedData.percentAchieved >= 100 ? 'up' : 'down'}
          icon={DollarSign} iconColor="#FA5A7D" darkIconColor="#E31A1A" bgIcon="bg-[#FA5A7D]/10" darkBgIcon="bg-[#E31A1A]/10"
        />
        <StatCard 
          title="Tổng Mục Tiêu" 
          value={formatShortCurrency(aggregatedData.totalTarget)}
          sub="Doanh thu kỳ vọng" 
          trend="up"
          icon={Target} iconColor="#FF947A" darkIconColor="#FFB547" bgIcon="bg-[#FF947A]/10" darkBgIcon="bg-[#FFB547]/10"
        />
        <StatCard 
          title="Tổng Đơn Hàng" 
          value={aggregatedData.totalOrders.toLocaleString()} 
          sub="Theo bộ lọc thời gian" 
          trend="up"
          icon={ShoppingBag} iconColor="#3CD856" darkIconColor="#05CD99" bgIcon="bg-[#3CD856]/10" darkBgIcon="bg-[#05CD99]/10"
        />
        <StatCard 
          title="Khách Hàng Mới" 
          value={aggregatedData.totalNewCustomers.toLocaleString()} 
          sub="Theo bộ lọc thời gian" 
          trend="up"
          icon={Users} iconColor="#BF83FF" darkIconColor="#7B61FF" bgIcon="bg-[#BF83FF]/10" darkBgIcon="bg-[#7B61FF]/10"
        />
      </div>

      {/* 2. MAIN CHARTS - TARGET VS REALITY & ORDER STATUS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 break-inside-avoid">
        
        {/* Biểu đồ cột: So sánh chi tiết Mục tiêu vs Thực tế */}
        <div className="lg:col-span-2 bg-white dark:bg-dark-bg-secondary p-6 rounded-[20px] shadow-sm dark:shadow-card-dark border border-gray-100 dark:border-dark-border card-print-style flex flex-col">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-[#2B3674] dark:text-dark-text-primary">Chi Tiết Mục Tiêu vs Thực Tế</h3>
              <div className="p-1.5 bg-[#F4F7FE] dark:bg-dark-bg-primary rounded-lg text-[#4318FF] dark:text-dark-neon-blue">
                <Activity size={14} />
              </div>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex bg-[#F4F7FE] dark:bg-dark-bg-primary p-1 rounded-lg">
              {['Day', 'Week', 'Month', 'Year'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTargetTimeFilter(filter as any)}
                  className={`
                    px-3 py-1 text-xs font-bold rounded-md transition-all
                    ${targetTimeFilter === filter 
                      ? 'bg-white dark:bg-dark-bg-secondary text-[#4318FF] dark:text-dark-neon-blue shadow-sm' 
                      : 'text-gray-400 dark:text-dark-text-muted hover:text-[#4318FF] dark:hover:text-white'}
                  `}
                >
                  {filter === 'Day' ? 'Ngày' : filter === 'Week' ? 'Tuần' : filter === 'Month' ? 'Tháng' : 'Năm'}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1 w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA_TARGET_SETS[targetTimeFilter]} barSize={20} barGap={0}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1B254B" : "#E0E5F2"} opacity={0.5} />
                <XAxis dataKey="name" stroke="#A3AED0" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis 
                  stroke="#A3AED0" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={formatShortCurrency}
                />
                <RechartsTooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: isDark ? '#0A1122' : '#fff', border: isDark ? '1px solid #1B254B' : '1px solid #E0E5F2', borderRadius: '10px', color: isDark ? '#fff' : '#2B3674' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}/>
                <Bar 
                  dataKey="MucTieu" 
                  name="Mục tiêu" 
                  fill={isDark ? "#2B3674" : "#E0E5F2"} 
                  radius={[4, 4, 0, 0]} 
                />
                <Bar 
                  dataKey="ThucTe" 
                  name="Thực tế" 
                  fill={isDark ? "#7B61FF" : "#4318FF"} 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Widget: Trạng Thái Đơn Hàng (PieChart) */}
        <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-[20px] shadow-sm dark:shadow-card-dark border border-gray-100 dark:border-dark-border flex flex-col items-center justify-center card-print-style">
          <h3 className="text-lg font-bold text-[#2B3674] dark:text-dark-text-primary mb-2 w-full text-left">Trạng Thái Đơn Hàng</h3>
          
          <div className="relative w-full h-[220px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={aggregatedData.statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {aggregatedData.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: isDark ? '#0A1122' : '#fff', border: 'none', borderRadius: '10px', color: isDark ? '#fff' : '#2B3674' }} 
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-[#2B3674] dark:text-dark-text-primary">
                {aggregatedData.totalOrders}
              </span>
              <span className="text-xs text-gray-400 dark:text-dark-text-muted">Tổng đơn</span>
            </div>
          </div>

          <div className="w-full mt-2 space-y-3">
             {aggregatedData.statusData.map((item, idx) => (
               <div key={idx} className="flex justify-between items-center text-sm">
                 <div className="flex items-center gap-2 text-gray-600 dark:text-dark-text-secondary">
                   <span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.color}}></span>
                   {item.name}
                 </div>
                 <span className="font-bold text-[#2B3674] dark:text-dark-text-primary">{item.value}</span>
               </div>
             ))}
          </div>
        </div>

      </div>

      {/* 3. ADDITIONAL CHARTS (Trend Area Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 break-inside-avoid">
         <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-[20px] shadow-sm dark:shadow-card-dark border border-gray-100 dark:border-dark-border card-print-style">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-[#2B3674] dark:text-dark-text-primary">Xu Hướng Doanh Thu (Mock)</h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DATA_REVENUE}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={isDark ? "#00E5FF" : "#4318FF"} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={isDark ? "#00E5FF" : "#4318FF"} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1B254B" : "#E0E5F2"} opacity={0.5} />
                  <XAxis dataKey="name" stroke="#A3AED0" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="#A3AED0" fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatShortCurrency} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: isDark ? '#0A1122' : '#fff', border: isDark ? '1px solid #1B254B' : '1px solid #E0E5F2', borderRadius: '10px', color: isDark ? '#fff' : '#2B3674' }}
                    formatter={(value: number) => formatCurrency(value)}
                  />
                  <Area type="monotone" dataKey="TrucTuyen" stroke={isDark ? "#00E5FF" : "#4318FF"} strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         {/* Top Products */}
        <div className="bg-white dark:bg-dark-bg-secondary p-6 rounded-[20px] shadow-sm dark:shadow-card-dark border border-gray-100 dark:border-dark-border card-print-style">
          <h3 className="text-lg font-bold text-[#2B3674] dark:text-dark-text-primary mb-6">Sản Phẩm Bán Chạy</h3>
          <div className="space-y-6">
            {TOP_PRODUCTS.map((p, i) => {
              const color = isDark ? p.darkColor : p.color;
              return (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 dark:text-dark-text-muted font-bold text-xs">0{i+1}</span>
                    <div>
                      <p className="text-sm font-bold text-[#2B3674] dark:text-dark-text-primary">{p.name}</p>
                      <div className="w-24 h-1.5 bg-gray-100 dark:bg-dark-bg-tertiary rounded-full mt-1 overflow-hidden">
                        <div className="h-full rounded-full" style={{width: `${p.popularity}%`, backgroundColor: color}}></div>
                      </div>
                    </div>
                  </div>
                  <span 
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: isDark ? `${color}20` : `${color}15`, color: color }}
                  >
                    {p.sales}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Dashboard;