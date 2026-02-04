import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StoryCard from '../components/StoryCard';

const categories = [
  { id: "classic", label: "Classic Literature" },
  { id: "children", label: "Children's Stories" }
];

export default function Home({ onPlayStory }) {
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

  const featuredStories = stories.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-sage/30 to-cream" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Stories to Listen,
              <br />
              <span className="text-terracotta">Worlds to Discover</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Immerse yourself in timeless tales and beloved classics.
              From the enchanting worlds of children's literature to the
              masterpieces of classic fiction—all brought to life through audio.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/categories" className="btn-primary">
                Browse Library
              </Link>
              {featuredStories[0] && (
                <Link to={`/story/${featuredStories[0].id}`} className="btn-secondary">
                  Start Listening
                </Link>
              )}
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 -z-10 hidden lg:block">
            <div className="w-64 h-64 rounded-full bg-sage/50 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/categories?filter=${category.id}`}
              className="px-5 py-2.5 bg-white rounded-full text-sm font-medium text-gray-600 hover:bg-sage hover:text-gray-900 transition-colors shadow-sm"
            >
              {category.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Stories */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-gray-900">
            Featured Stories
          </h2>
          <Link
            to="/categories"
            className="text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors"
          >
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-terracotta border-r-transparent" />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        )}
      </section>

      {/* Why Listen Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-12">
            Your Personal Library
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 bg-sage rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2">
                Curated Collection
              </h3>
              <p className="text-gray-600 text-sm">
                Classic literature and beloved children's stories, carefully selected for quality and timelessness.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-sage rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2">
                Listen Anywhere
              </h3>
              <p className="text-gray-600 text-sm">
                Enjoy your audiobooks on any device. Perfect for commutes, bedtime, or quiet afternoon moments.
              </p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-sage rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-terracotta" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-lg font-semibold text-gray-900 mb-2">
                Made with Care
              </h3>
              <p className="text-gray-600 text-sm">
                A calm, focused experience designed to let you lose yourself in the magic of storytelling.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
