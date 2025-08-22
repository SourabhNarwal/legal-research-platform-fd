import { Link } from 'react-router-dom';
import { FaSearch, FaGavel, FaBook, FaShieldAlt } from 'react-icons/fa';

const HomePage = () => {
  const popularTopics = [
    {
      title: "Know Your Rights",
      icon: <FaShieldAlt className="text-2xl text-blue-600" />,
      description: "Learn about your fundamental rights and legal protections"
    },
    {
      title: "Recent Judgments",
      icon: <FaGavel className="text-2xl text-blue-600" />,
      description: "Stay updated with latest Supreme Court and High Court decisions"
    },
    {
      title: "Legal Research",
      icon: <FaBook className="text-2xl text-blue-600" />,
      description: "Access comprehensive legal research tools and resources"
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Your AI Legal Assistant – Research, Analyze, and Learn Law Smarter
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Get instant answers to your legal questions, access case law, and stay updated with the latest legal developments.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <Link to="/chat" className="btn btn-primary text-lg px-8">
            Ask a Question
          </Link>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search crimes, keywords, case names..."
              className="input pl-10 pr-4"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </section>

      {/* Popular Topics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {popularTopics.map((topic, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-center space-x-4 mb-4">
                  {topic.icon}
                  <h3 className="text-xl font-semibold">{topic.title}</h3>
                </div>
                <p className="text-gray-600">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage; 