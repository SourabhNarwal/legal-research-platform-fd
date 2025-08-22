import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaFilter, FaTimes } from 'react-icons/fa';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    court: '',
    year: '',
    crimeType: ''
  });

  // Mock search results
  const searchResults = [
    {
      id: 1,
      title: 'State vs. John Doe',
      description: 'Supreme Court judgment on cybercrime case involving data theft',
      court: 'Supreme Court',
      year: 2023,
      crimeType: 'Cybercrime'
    },
    {
      id: 2,
      title: 'Smith vs. Corporation',
      description: 'High Court ruling on corporate fraud and embezzlement',
      court: 'High Court',
      year: 2022,
      crimeType: 'Fraud'
    }
  ];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">
          Search Results for "{query}"
        </h1>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="btn flex items-center gap-2"
        >
          {showFilters ? <FaTimes /> : <FaFilter />}
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Filters Sidebar */}
        {showFilters && (
          <div className="w-64 bg-white p-4 rounded-lg shadow-sm">
            <h2 className="font-semibold mb-4">Filters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Court
                </label>
                <select
                  value={filters.court}
                  onChange={(e) => handleFilterChange('court', e.target.value)}
                  className="input"
                >
                  <option value="">All Courts</option>
                  <option value="Supreme Court">Supreme Court</option>
                  <option value="High Court">High Court</option>
                  <option value="District Court">District Court</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <select
                  value={filters.year}
                  onChange={(e) => handleFilterChange('year', e.target.value)}
                  className="input"
                >
                  <option value="">All Years</option>
                  <option value="2023">2023</option>
                  <option value="2022">2022</option>
                  <option value="2021">2021</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Crime Type
                </label>
                <select
                  value={filters.crimeType}
                  onChange={(e) => handleFilterChange('crimeType', e.target.value)}
                  className="input"
                >
                  <option value="">All Types</option>
                  <option value="Cybercrime">Cybercrime</option>
                  <option value="Fraud">Fraud</option>
                  <option value="Theft">Theft</option>
                  <option value="Assault">Assault</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Search Results */}
        <div className="flex-1">
          <div className="space-y-4">
            {searchResults.map(result => (
              <div
                key={result.id}
                className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-2">{result.title}</h3>
                <p className="text-gray-600 mb-2">{result.description}</p>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span>{result.court}</span>
                  <span>{result.year}</span>
                  <span>{result.crimeType}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center">
            <nav className="flex items-center gap-2">
              <button className="btn">Previous</button>
              <button className="btn btn-primary">1</button>
              <button className="btn">2</button>
              <button className="btn">3</button>
              <button className="btn">Next</button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage; 