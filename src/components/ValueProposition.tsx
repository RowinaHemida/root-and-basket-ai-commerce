import React from 'react';
import { Apple, FileText, ShoppingBag, Layers } from 'lucide-react';

export const ValueProposition: React.FC = () => {
  const values = [
    {
      icon: Apple,
      title: 'Fresh Produce Selection',
      description:
        'A variety of fruits, vegetables, herbs, and organic grocery items for daily cooking.',
    },
    {
      icon: FileText,
      title: 'Clear Product Details',
      description:
        'Straightforward details on item units, origins, and practical storage advice.',
    },
    {
      icon: ShoppingBag,
      title: 'Itemized Basket Summary',
      description:
        'Quickly adjust item quantities and review your clear grocery subtotal at any time.',
    },
    {
      icon: Layers,
      title: 'Organized Departments',
      description:
        'Easily browse produce categories and filter for specific ingredients or dietary preferences.',
    },
  ];

  return (
    <section className="bg-[#FCFDF7] border-y border-[#4F7A0B]/10 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#4F7A0B]">
            About Root &amp; Basket
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#354B00] tracking-tight mt-1">
            Simple &amp; Fresh Grocery Shopping
          </h2>
          <p className="text-sm text-gray-600 mt-2 leading-relaxed">
            Everyday grocery shopping with a clear catalog of fruits, vegetables, culinary herbs, and organic essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 border border-[#4F7A0B]/10 shadow-xs hover:border-[#4F7A0B]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B] mb-4">
                  <Icon className="w-6 h-6 text-[#4F7A0B]" />
                </div>
                <h3 className="font-bold text-base text-[#354B00] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
