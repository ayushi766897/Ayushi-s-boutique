const Brands = () => {
  const brands = [
    { id: 1, name: "Nike", logo: null },
    { id: 2, name: "Adidas", logo: null },
    { id: 3, name: "Zara", logo: null },
    { id: 4, name: "H&M", logo: null },
    { id: 5, name: "Gucci", logo: null },
    { id: 6, name: "Prada", logo: null },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 animate-fade-in-up">
            Trusted by Leading Brands
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            We partner with the best brands to bring you premium quality
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {brands.map((brand, index) => (
            <div 
              key={brand.id} 
              className="flex justify-center animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 w-32 h-24 flex items-center justify-center hover:from-purple-50 hover:to-indigo-50 transition-all duration-500 transform hover:-translate-y-1 hover:shadow-lg border border-gray-200">
                <div className="bg-gradient-to-br from-gray-200 to-gray-300 border-2 border-dashed border-gray-300 rounded-xl w-20 h-12 flex items-center justify-center text-gray-500 font-bold">
                  {brand.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;