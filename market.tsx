import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Button } from './ui/button';

// Define product types for filtering
const productTypes = ['All', 'Wheat', 'Paddy', 'Corn', 'Vegetables', 'Fruits'];

// Sample product data
const products = [
  {
    id: 1,
    name: 'Organic Wheat',
    description: 'Premium quality wheat grown naturally',
    price: '₹2,500/quintal',
    type: 'Wheat',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Rajesh Kumar',
      farm: 'Green Fields Farm',
      location: 'Haryana, India',
      contact: '+91 98765 43210',
      email: 'rajesh@example.com'
    }
  },
  {
    id: 2,
    name: 'Basmati Rice',
    description: 'Aromatic long-grain rice from Punjab',
    price: '₹3,200/quintal',
    type: 'Paddy',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e8ac?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Amrita Singh',
      farm: 'Punjab Rice Fields',
      location: 'Punjab, India',
      contact: '+91 87654 32109',
      email: 'amrita@example.com'
    }
  },
  {
    id: 3,
    name: 'Yellow Corn',
    description: 'Fresh corn harvested from organic farms',
    price: '₹1,800/quintal',
    type: 'Corn',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Vijay Patel',
      farm: 'Sunshine Farms',
      location: 'Gujarat, India',
      contact: '+91 76543 21098',
      email: 'vijay@example.com'
    }
  },
  {
    id: 4,
    name: 'Fresh Tomatoes',
    description: 'Ripe, juicy tomatoes from greenhouse',
    price: '₹25/kg',
    type: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Lakshmi Devi',
      farm: 'Green Harvest',
      location: 'Karnataka, India',
      contact: '+91 65432 10987',
      email: 'lakshmi@example.com'
    }
  },
  {
    id: 5,
    name: 'Alphonso Mangoes',
    description: 'Premium mangoes from Ratnagiri',
    price: '₹600/dozen',
    type: 'Fruits',
    image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Suresh Patil',
      farm: 'Konkan Orchards',
      location: 'Maharashtra, India',
      contact: '+91 54321 09876',
      email: 'suresh@example.com'
    }
  },
  {
    id: 6,
    name: 'Organic Wheat Flour',
    description: 'Stone-ground wheat flour, perfect for chapatis',
    price: '₹60/kg',
    type: 'Wheat',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80',
    farmer: {
      name: 'Anand Sharma',
      farm: 'Organic Valley',
      location: 'Madhya Pradesh, India',
      contact: '+91 43210 98765',
      email: 'anand@example.com'
    }
  }
];

export function Market() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<null | typeof products[0]['farmer']>(null);

  // Filter products based on search term and selected type
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || product.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Agricultural Market</h1>
        <p className="mt-2 text-gray-600">Find and trade agricultural products directly with farmers</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
        <Button 
          variant="outline" 
          className="flex items-center gap-2"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-5 w-5" />
          Filters
        </Button>
      </div>

      {showFilters && (
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">Filter by Type</h3>
            <button onClick={() => setShowFilters(false)} className="text-gray-500 hover:text-gray-700">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {productTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  selectedType === type
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <div key={product.id} className="overflow-hidden rounded-lg bg-white shadow-md transition-transform hover:scale-[1.02]">
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
              <p className="mt-1 text-gray-600">{product.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-primary-600">{product.price}</span>
                <Button 
                  size="sm"
                  onClick={() => setSelectedFarmer(product.farmer)}
                >
                  Contact Seller
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="mt-8 text-center">
          <p className="text-gray-600">No products found matching your criteria.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchTerm('');
              setSelectedType('All');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Farmer Contact Modal */}
      {selectedFarmer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Farmer Details</h3>
              <button onClick={() => setSelectedFarmer(null)} className="text-gray-500 hover:text-gray-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Farmer Name</p>
                <p className="font-medium">{selectedFarmer.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Farm</p>
                <p className="font-medium">{selectedFarmer.farm}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">{selectedFarmer.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact</p>
                <p className="font-medium">{selectedFarmer.contact}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{selectedFarmer.email}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setSelectedFarmer(null)}
              >
                Close
              </Button>
              <Button>
                Send Message
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}