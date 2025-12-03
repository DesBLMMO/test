import { useState, useRef } from 'react';
import { Plus, Trash2, Calendar, Package } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';

const PRODUCTS = [
  { id: 'P001', name: 'Laptop Dell XPS 13' },
  { id: 'P002', name: 'iPhone 15 Pro Max' },
  { id: 'P003', name: 'Samsung Galaxy S24' },
];

interface ImportItem {
  productId: string;
  productName: string;
  quantity: number;
}

interface ImportSlip {
  id: string;
  date: string;
  supplier: string;
  items: ImportItem[];
}

const MOCK_HISTORY: ImportSlip[] = [
  {
    id: '#I001',
    supplier: 'Công ty TNHH ABC',
    date: '2024-11-15',
    items: [
      { productId: 'P001', productName: 'Laptop Dell XPS 13', quantity: 10 },
      { productId: 'P002', productName: 'iPhone 15 Pro Max', quantity: 15 },
    ]
  }
];

const extractId = (id: string) => parseInt(id.replace('#I', ''));

const maxId = MOCK_HISTORY.reduce((max, item) => {
  const num = extractId(item.id);
  return num > max ? num : max;
}, 0);

const formatId = (num: number) => num.toString().padStart(3, '0');

const ImportGoods = () => {

  const [history, setHistory] = useState<ImportSlip[]>(MOCK_HISTORY);
  
  const nextIdCounter = useRef(maxId + 1);

  const [importDate, setImportDate] = useState(new Date().toISOString().split('T')[0]); // Mặc định hôm nay
  const [supplier, setSupplier] = useState('');

  const [tempItems, setTempItems] = useState<ImportItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState<number | string>('');

  const handleAddToTemp = () => {
    const product = PRODUCTS.find(p => p.id === selectedProductId);
    const qty = Number(quantity);

    if (!product || !qty || qty <= 0) return;

    const existingItemIndex = tempItems.findIndex(item => item.productId === product.id);
    
    if (existingItemIndex >= 0) {
      const updatedItems = [...tempItems];
      updatedItems[existingItemIndex].quantity += qty;
      setTempItems(updatedItems);
    } else {
      setTempItems([...tempItems, {
        productId: product.id,
        productName: product.name,
        quantity: qty
      }]);
    }

    setSelectedProductId('');
    setQuantity('');
  };

  const handleRemoveTemp = (index: number) => {
    const newItems = [...tempItems];
    newItems.splice(index, 1);
    setTempItems(newItems);
  };

  const handleConfirmImport = () => {
    if (!supplier || tempItems.length === 0) return;

    const newId = `#I${formatId(nextIdCounter.current)}`;

    const newSlip: ImportSlip = {
      id: newId,
      date: importDate,
      supplier: supplier,
      items: tempItems
    };

    setHistory([newSlip, ...history]); 

    nextIdCounter.current += 1;

    setSupplier('');
    setTempItems([]);
  };

  const handleDeleteSlip = (id: string) => {
    if (confirm('Bạn có chắc muốn xóa phiếu nhập này?')) {
      setHistory(history.filter(slip => slip.id !== id));
    }
  };

  return (
    <div className="space-y-6">
  
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Quản lý nhập kho</h2>
          <p className="text-sm text-gray-500 mt-1">Nhập hàng mới vào kho và cập nhật tồn kho</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Phiếu nhập kho</h3>
            
            <div className="space-y-4">

              <div>
                <label className="block mb-1.5 text-sm font-medium text-gray-700">Thời gian nhập</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Calendar className="w-5 h-5 text-gray-400" />
                  </div>
                  <input 
                    type="date" 
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm text-gray-700"
                    value={importDate}
                    onChange={(e) => setImportDate(e.target.value)}
                  />
                </div>
              </div>

              <Input 
                label="Đơn vị nhập / Nhà cung cấp" 
                placeholder="VD: Công ty TNHH ABC" 
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
              />

              <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <label className="block mb-2 text-sm font-medium text-gray-700">Thêm sản phẩm nhập</label>
                <div className="flex gap-2 items-end">
                  <div className="flex-1">
                    <Select 
                      options={PRODUCTS.map(p => ({ value: p.id, label: p.name }))}
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      placeholder="-- Chọn sản phẩm --"
                    />
                  </div>
                  <div className="w-32">
                    <Input 
                      label="" 
                      type="number" 
                      placeholder="Số lượng" 
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                    />
                  </div>

                  <div className="w-[42px]">
                     <Button 
                       onClick={handleAddToTemp}
                       variant="success"
                       className="px-0 h-[42px]"
                       icon={<Plus size={20} />} 
                     />
                  </div>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Danh sách nhập</label>
                <div className="border border-gray-200 rounded-lg min-h-[120px] bg-white">
                  {tempItems.length === 0 ? (
                    <div className="h-32 flex items-center justify-center text-gray-400 text-sm">
                      Chưa có sản phẩm nào
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {tempItems.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-3 hover:bg-gray-50">
                          <div className="flex items-center">
                            <Package className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-sm font-medium text-gray-800">{item.productName}</p>
                              <p className="text-xs text-gray-500">Mã: {item.productId}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-bold text-blue-600">SL: {item.quantity}</span>
                            <button onClick={() => handleRemoveTemp(index)} className="text-red-400 hover:text-red-600">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <Button 
                onClick={handleConfirmImport}
                disabled={!supplier || tempItems.length === 0}
                className={(!supplier || tempItems.length === 0) ? 'bg-gray-300 hover:bg-gray-300 cursor-not-allowed focus:ring-0' : ''}
              >
                Xác nhận nhập kho
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-full max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Lịch sử nhập kho</h3>
            
            <div className="space-y-4">
              {history.map((slip) => (
                <div key={slip.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow bg-white">

                  <div className="mb-3">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-gray-800">Phiếu nhập {slip.id}</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium mt-1">{slip.supplier}</p>
                    <p className="text-xs text-gray-400 mt-1">{slip.date}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 space-y-1 mb-3 border border-gray-100">
                    {slip.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.productName}</span>

                        <span className="font-bold text-green-600">+{item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <Button 
                    onClick={() => handleDeleteSlip(slip.id)}
                    variant="outline"
                    className="text-red-600 border-red-200 hover:bg-red-50 focus:ring-red-200 py-2 text-xs"
                    icon={<Trash2 size={14} />}
                  >
                    Xóa phiếu nhập
                  </Button>
                </div>
              ))}
              
              {history.length === 0 && (
                <div className="text-center text-gray-400 text-sm py-4">Chưa có lịch sử nhập</div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ImportGoods;