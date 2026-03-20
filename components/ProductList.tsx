
import React from 'react';
import { Star, ArrowRight } from 'lucide-react';

const ProductList: React.FC = () => {
  const products = [
    {
      id: 1,
      name: 'Janpriya Premium Groundnut Oil',
      size: '15 KG Tin',
      price: '₹2,450',
      tag: 'Best Seller',
      image: 'https://picsum.photos/400/500?random=1'
    },
    {
      id: 2,
      name: 'Janpriya Refined Groundnut Oil',
      size: '5 Litre Jar',
      price: '₹950',
      tag: 'Household Choice',
      image: 'https://picsum.photos/400/500?random=2'
    },
    {
      id: 3,
      name: 'Janpriya Groundnut Oil (Pet)',
      size: '1 Litre Bottle',
      price: '₹195',
      tag: 'Value Pack',
      image: 'https://picsum.photos/400/500?random=3'
    },
    {
      id: 4,
      name: 'Janpriya Cold Pressed Oil',
      size: '2 Litre Jar',
      price: '₹480',
      tag: 'Healthy Living',
      image: 'https://picsum.photos/400/500?random=4'
    }
  ];

  return (
    <section className="py-24 bg-[#fef9f1]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Premium Range</h2>
          <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Experience the purest essence of groundnuts, harvested from the finest fields and processed with traditional care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {product.tag}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-xs text-gray-400 ml-1">(120+ reviews)</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-red-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4 font-medium uppercase tracking-wider">{product.size}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                  <button className="bg-red-50 text-red-600 p-3 rounded-xl hover:bg-red-600 hover:text-white transition-all shadow-sm">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col md:flex-row items-center justify-between bg-white rounded-3xl p-8 md:p-12 shadow-xl border-l-8 border-red-600">
           <div className="mb-8 md:mb-0">
             <h3 className="text-3xl font-bold text-gray-800 mb-4">Quality You Can Trust</h3>
             <ul className="space-y-3">
               <li className="flex items-center space-x-3 text-gray-600">
                 <div className="bg-red-100 p-1 rounded-full text-red-600 font-bold">✓</div>
                 <span>100% Natural, No Added Preservatives</span>
               </li>
               <li className="flex items-center space-x-3 text-gray-600">
                 <div className="bg-red-100 p-1 rounded-full text-red-600 font-bold">✓</div>
                 <span>Traditional Slow-Press Extraction</span>
               </li>
               <li className="flex items-center space-x-3 text-gray-600">
                 <div className="bg-red-100 p-1 rounded-full text-red-600 font-bold">✓</div>
                 <span>Certified Quality Standard (FSSAI)</span>
               </li>
             </ul>
           </div>
           <div className="flex-shrink-0">
             <div className="relative group">
                <div className="absolute inset-0 bg-red-600 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-white border-2 border-red-600 rounded-2xl p-6 flex flex-col items-center shadow-lg">
                   <div className="bg-red-600 text-white p-4 rounded-full mb-4">
                     <Star size={32} />
                   </div>
                   <div className="text-3xl font-extrabold text-gray-900">4.9/5</div>
                   <div className="text-gray-500 font-medium">Customer Satisfaction</div>
                </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default ProductList;
