import { useState } from "react";
import { X } from "lucide-react";

const UpdateProductPopup = ({ 
  selectedProduct, 
  setShowUpdatePopup, 
  setSelectedProduct, 
  setProducts, 
  products 
}) => {
  const [formData, setFormData] = useState({
    name: selectedProduct?.name || '',
    description: selectedProduct?.description || '',
    oldPrice: selectedProduct?.oldPrice || '',
    newPrice: selectedProduct?.newPrice || selectedProduct?.price || '',
    discount: selectedProduct?.discount || '',
    isNew: selectedProduct?.isNew || false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedProduct = {
        name: formData.name,
        description: formData.description,
        price: parseInt(formData.newPrice), // Set price same as newPrice for backward compatibility
        oldPrice: formData.oldPrice ? parseInt(formData.oldPrice) : null,
        newPrice: parseInt(formData.newPrice),
        discount: formData.discount || null,
        isNew: formData.isNew
      };

      const response = await fetch(`https://fog-assesment.onrender.com/api/products/${selectedProduct._id || selectedProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedProduct),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      // Update the product in the frontend state
      setProducts(products.map(p => 
        (p._id === selectedProduct._id || p.id === selectedProduct.id) ? result : p
      ));
      
      setShowUpdatePopup(false);
      setSelectedProduct(null);
      
      console.log('Product updated successfully');
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Failed to update product. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Update Product</h2>
          <button
            onClick={() => {
              setShowUpdatePopup(false);
              setSelectedProduct(null);
            }}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Old Price (Optional)
            </label>
            <input
              type="number"
              value={formData.oldPrice}
              onChange={(e) => setFormData({...formData, oldPrice: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
              placeholder="Enter original price"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Price (Current Price)
            </label>
            <input
              type="number"
              required
              value={formData.newPrice}
              onChange={(e) => setFormData({...formData, newPrice: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
              placeholder="Enter current selling price"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Discount (Optional)
            </label>
            <input
              type="text"
              value={formData.discount}
              onChange={(e) => setFormData({...formData, discount: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#B88E2F]"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={formData.isNew}
              onChange={(e) => setFormData({...formData, isNew: e.target.checked})}
              className="w-4 h-4 text-[#B88E2F] border-gray-300 rounded focus:ring-[#B88E2F]"
            />
            <label className="ml-2 text-sm font-medium text-gray-700">
              Mark as New Product
            </label>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setShowUpdatePopup(false);
                setSelectedProduct(null);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#B88E2F] text-white rounded-md hover:bg-[#A17B28]"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProductPopup;
