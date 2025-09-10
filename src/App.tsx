import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ProductTable from './components/ProductTable';
import { mockProducts } from './data/mockProducts';

function App() {
  const [activeMenuItem, setActiveMenuItem] = useState('produtos');
  const [products] = useState(mockProducts);

  const handleMenuItemClick = (item: string) => {
    setActiveMenuItem(item);
  };

  const handleProductSelect = (productId: string, selected: boolean) => {
    console.log(`Produto ${productId} ${selected ? 'selecionado' : 'desselecionado'}`);
  };

  const handleProductAction = (productId: string, action: string) => {
    console.log(`Ação "${action}" executada no produto ${productId}`);
  };

  return (
    <div className="flex h-screen bg-gray-900">
      <Sidebar 
        activeItem={activeMenuItem}
        onItemClick={handleMenuItemClick}
      />
      <ProductTable 
        products={products}
        onProductSelect={handleProductSelect}
        onProductAction={handleProductAction}
      />
    </div>
  );
}

export default App;