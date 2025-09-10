import React, { useState } from 'react';
import { Search, TrendingUp, Plus, Trash2 } from 'lucide-react';

interface Product {
  id: string;
  nome: string;
  descricao: string;
  codigo: string;
  unidade: string;
  preco: number;
  selected?: boolean;
}

interface ProductTableProps {
  products: Product[];
  onProductSelect?: (productId: string, selected: boolean) => void;
  onProductAction?: (productId: string, action: string) => void;
}

const ProductTable: React.FC<ProductTableProps> = ({ 
  products, 
  onProductSelect,
  onProductAction 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(new Set());

  const handleSelectProduct = (productId: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(productId)) {
      newSelected.delete(productId);
    } else {
      newSelected.add(productId);
    }
    setSelectedProducts(newSelected);
    onProductSelect?.(productId, newSelected.has(productId));
  };

  const filteredProducts = products.filter(product =>
    product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.codigo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 bg-gray-900 text-white">
      {/* Header com busca e ícone de gráfico */}
      <div className="flex items-center justify-between p-6 border-b border-gray-700">
        <div className="flex-1 max-w-2xl relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Buscar Produto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-800 text-white pl-10 pr-4 py-3 rounded-md border border-gray-600 focus:border-gray-500 focus:outline-none transition-colors"
          />
        </div>
        <button className="ml-4 p-3 bg-red-600 hover:bg-red-700 rounded-md transition-colors">
          <TrendingUp size={20} />
        </button>
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-800 border-b border-gray-700">
            <tr>
              <th className="w-12 px-4 py-4"></th>
              <th className="text-left px-4 py-4 font-medium text-gray-300">PRODUTO</th>
              <th className="text-left px-4 py-4 font-medium text-gray-300">DESCRIÇÃO</th>
              <th className="text-left px-4 py-4 font-medium text-gray-300">CÓDIGO</th>
              <th className="text-left px-4 py-4 font-medium text-gray-300">UNIDADE</th>
              <th className="text-left px-4 py-4 font-medium text-gray-300">PREÇO</th>
              <th className="w-20 px-4 py-4"></th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product, index) => (
              <tr 
                key={product.id} 
                className={`border-b border-gray-700 hover:bg-gray-800 transition-colors ${
                  index % 2 === 0 ? 'bg-gray-900' : 'bg-gray-850'
                }`}
              >
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedProducts.has(product.id)}
                    onChange={() => handleSelectProduct(product.id)}
                    className="w-4 h-4 bg-gray-700 border-gray-600 rounded text-red-600 focus:ring-red-500 focus:ring-2"
                  />
                </td>
                <td className="px-4 py-4 text-gray-200">{product.nome}</td>
                <td className="px-4 py-4 text-gray-300">{product.descricao}</td>
                <td className="px-4 py-4 text-gray-300">{product.codigo}</td>
                <td className="px-4 py-4 text-gray-300">{product.unidade}</td>
                <td className="px-4 py-4 text-green-400 font-medium">
                  R${product.preco.toFixed(2).replace('.', ',')}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onProductAction?.(product.id, 'add')}
                      className="p-1 text-gray-400 hover:text-white transition-colors"
                      title="Adicionar"
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      onClick={() => onProductAction?.(product.id, 'delete')}
                      className="p-1 text-gray-400 hover:text-red-400 transition-colors"
                      title="Remover"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">Nenhum produto encontrado</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;