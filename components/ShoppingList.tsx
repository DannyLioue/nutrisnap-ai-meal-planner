import React, { useState, useEffect } from 'react';
import { ShoppingItem } from '../types';
import { ShoppingCart, Copy, Check } from 'lucide-react';

interface ShoppingListProps {
  items: ShoppingItem[];
}

const categoryMap: Record<string, string> = {
  'Protein': '肉蛋奶 / 蛋白质',
  'Vegetable': '蔬菜 / 菌菇',
  'Fruit': '水果',
  'Grain': '主食 / 谷物',
  'Spice/Condiment': '调味品',
  'Other': '其他'
};

export const ShoppingList: React.FC<ShoppingListProps> = ({ items }) => {
  const [localItems, setLocalItems] = useState<ShoppingItem[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Initialize items with checked: false if not present
    setLocalItems(items.map(i => ({ ...i, checked: false })));
  }, [items]);

  const toggleItem = (index: number) => {
    const newItems = [...localItems];
    newItems[index].checked = !newItems[index].checked;
    setLocalItems(newItems);
  };

  const handleCopy = () => {
    const text = localItems
      .map(i => `[${i.checked ? 'x' : ' '}] ${i.name} (${i.quantity})`)
      .join('\n');
    navigator.clipboard.writeText(`我的减脂购物清单:\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Group by category
  const grouped = localItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ShoppingItem[]>);

  const checkedCount = localItems.filter(i => i.checked).length;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-stone-100 flex flex-col md:flex-row overflow-hidden min-h-[500px]">
      {/* Left Panel: List */}
      <div className="flex-1 p-6 md:border-r border-stone-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-stone-800 flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-green-600" />
            采购清单
          </h2>
          <button 
            onClick={handleCopy}
            className="text-xs font-semibold text-green-700 hover:bg-green-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "已复制" : "复制清单"}
          </button>
        </div>

        <div className="space-y-6 h-[500px] overflow-y-auto pr-2">
          {Object.entries(grouped).map(([category, catItems]) => (
            <div key={category}>
              <h3 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3 sticky top-0 bg-white py-2 z-10">
                {categoryMap[category] || category}
              </h3>
              <div className="space-y-2">
                {catItems.map((item, idx) => {
                    // Find original index to toggle correctly
                    const realIndex = localItems.indexOf(item);
                    return (
                        <div 
                            key={idx}
                            onClick={() => toggleItem(realIndex)}
                            className={`
                            group flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all
                            ${item.checked ? 'bg-stone-50 opacity-60' : 'hover:bg-green-50/50'}
                            `}
                        >
                            <div className={`
                            mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors
                            ${item.checked ? 'bg-green-500 border-green-500' : 'border-stone-300 group-hover:border-green-400'}
                            `}>
                            {item.checked && <Check className="w-3.5 h-3.5 text-white" />}
                            </div>
                            <div>
                            <p className={`text-sm font-medium ${item.checked ? 'text-stone-400 line-through' : 'text-stone-800'}`}>
                                {item.name}
                            </p>
                            <p className="text-xs text-stone-500">{item.quantity}</p>
                            </div>
                        </div>
                    );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel: Summary */}
      <div className="w-full md:w-64 bg-stone-50 p-6 flex flex-col">
        <h3 className="text-sm font-bold text-stone-800 mb-4">概览</h3>
        
        <div className="bg-white rounded-xl p-4 border border-stone-100 shadow-sm mb-6">
          <div className="text-3xl font-black text-green-600 mb-1">
            {checkedCount} <span className="text-lg text-stone-400 font-medium">/ {localItems.length}</span>
          </div>
          <div className="text-xs text-stone-500">已选购</div>
          <div className="w-full bg-stone-100 h-2 rounded-full mt-3 overflow-hidden">
             <div 
                className="bg-green-500 h-full transition-all duration-500" 
                style={{ width: `${(checkedCount / localItems.length) * 100}%`}}
             />
          </div>
        </div>

        <div className="space-y-3">
            <h4 className="text-xs font-semibold text-stone-500 uppercase">分类统计</h4>
            {Object.entries(grouped).map(([cat, items]) => (
                <div key={cat} className="flex justify-between text-sm">
                    <span className="text-stone-600">{categoryMap[cat] || cat}</span>
                    <span className="font-semibold text-stone-800">{items.length}</span>
                </div>
            ))}
        </div>

        <div className="mt-auto pt-6 text-center">
            <p className="text-xs text-stone-400 italic">
                "健康的购物是健康生活的第一步。"
            </p>
        </div>
      </div>
    </div>
  );
};