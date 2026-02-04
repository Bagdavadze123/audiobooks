import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import StoryCard from '../components/StoryCard';
import CategoryPill from '../components/CategoryPill';

const categories = [
  { id: "all", label: "All Stories" },
  { id: "classic", label: "Classic Literature" },
  { id: "children", label: "Children's Stories" }
];

export default function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('all');
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stories')
      .then(res => res.json())
      .then(data => {
        setStories(data.stories || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter && categories.some(c => c.id === filter)) {
      setActiveCategory(filter);
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ filter: categoryId });
    }
  };

  const filteredStories = activeCategory === 'all'
    ? stories
    : stories.filter(story => story.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Browse Stories
        </h1>
        <p className="text-gray-600 max-w-lg mx-auto">
          Explore our collection of audiobooks. Filter by category to find your next favorite listen.
        </p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((category) => (
          <CategoryPill
            key={category.id}
            category={category}
            isActive={activeCategory === category.id}
            onClick={handleCategoryChange}
          />
        ))}
      </div>

      {/* Stories Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-4 border-terracotta border-r-transparent" />
        </div>
      ) : filteredStories.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredStories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <p className="text-gray-500">No stories found in this category.</p>
        </div>
      )}

      {/* Story count */}
      {!loading && (
        <div className="text-center mt-10">
          <p className="text-sm text-gray-400">
            {filteredStories.length} {filteredStories.length === 1 ? 'story' : 'stories'}
          </p>
        </div>
      )}
    </div>
  );
}
