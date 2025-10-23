import { FiStar, FiUser } from 'react-icons/fi';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Fashion Blogger",
      content: "The quality of clothing from Ayushi's Boutique is exceptional. I've been a customer for over a year and have never been disappointed. The customer service is outstanding!",
      rating: 5,
      avatar: null
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Business Professional",
      content: "I was skeptical about online shopping, but Ayushi's Boutique exceeded my expectations. Fast shipping, perfect fit, and the materials feel premium. Will definitely order again!",
      rating: 5,
      avatar: null
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Style Influencer",
      content: "As someone who reviews fashion brands regularly, I can confidently say that Ayushi's Boutique offers some of the best value for money. The designs are trendy and timeless.",
      rating: 4,
      avatar: null
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Don't just take our word for it. Here's what our valued customers have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="card hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex items-center mb-4">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FiStar 
                      key={i} 
                      fill={i < testimonial.rating ? "currentColor" : "none"} 
                      className="mr-1 text-xl"
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700 mb-6 italic text-lg">"{testimonial.content}"</p>
              <div className="flex items-center">
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 border-2 border-dashed border-purple-200 rounded-xl w-16 h-16 flex items-center justify-center mr-4">
                  <FiUser className="text-purple-600 text-2xl" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;