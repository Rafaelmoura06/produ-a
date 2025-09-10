import React from 'react';
import { 
  Home, 
  FileText, 
  Upload, 
  Filter, 
  BarChart3, 
  Settings, 
  HelpCircle,
  Plus
} from 'lucide-react';

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem = 'produtos', onItemClick }) => {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Tela inicial' },
    { id: 'nota-manual', icon: FileText, label: 'Add nota manual' },
    { id: 'xml', icon: Upload, label: 'Add xml' },
    { id: 'filtros', icon: Filter, label: 'Filtros' },
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'configuracoes', icon: Settings, label: 'Configurações' },
    { id: 'ajuda', icon: HelpCircle, label: 'Ajuda' },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white h-screen flex flex-col">
      {/* Header com botão Adicionar Produto */}
      <div className="p-4">
        <button className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2">
          <Plus size={18} />
          Adicionar Produto
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onItemClick?.(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-md transition-colors duration-200 ${
                  activeItem === item.id 
                    ? 'bg-gray-700 text-white' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <item.icon size={18} />
                <span className="text-sm">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;