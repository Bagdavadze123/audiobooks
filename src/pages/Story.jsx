import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function Story({ onPlayStory, isPlaying, currentStory }) {
  const { id } = useParams();
  const [story, setStory] = useState(null);
  const [allStories, setAllStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    Promise.all([
      fetch(`/api/stories/${id}`).then(res => res.ok ? res.json() : Promise.reject()),
      fetch('/api/stories').then(res => res.json())
    ])
      .then(([storyData, storiesData]) => {
        setStory(storyData.story);
        setAllStories(storiesData.stories || []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 flex justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-terracotta border-r-transparent" />
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="font-serif text-2xl font-semibold text-gray-900 mb-2">
          Story Not Found
        </h1>
        <p className="text-gray-600 mb-6">
          We couldn't find the story you're looking for.
        </p>
        <Link to="/categories" className="btn-primary">
          Browse Stories
        </Link>
      </div>
    );
  }

  const isCurrentStory = currentStory?.id === story.id;
  const categoryLabel = story.category === 'classic' ? 'Classic Literature' : 'Children\'s Stories';
  const relatedStories = allStories.filter(s => s.category === story.category && s.id !== story.id).slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center gap-2 text-sm text-gray-500">
          <li>
            <Link to="/" className="hover:text-gray-700 transition-colors">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/categories" className="hover:text-gray-700 transition-colors">
              Stories
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium truncate">
            {story.title}
          </li>
        </ol>
      </nav>

      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        {/* Cover Image */}
        <div className="md:col-span-1">
          <div className="aspect-[3/4] bg-sage rounded-2xl overflow-hidden shadow-lg">
            <img
              src={story.cover}
              alt={story.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div
              className="w-full h-full hidden items-center justify-center bg-sage"
              style={{ display: 'none' }}
            >
              <svg className="w-24 h-24 text-terracotta/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
        </div>

        {/* Story Details */}
        <div className="md:col-span-2">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-sage text-sm font-medium text-gray-600 rounded-full">
              {categoryLabel}
            </span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {story.title}
          </h1>

          <p className="text-lg text-gray-600 mb-6">
            by {story.author}
          </p>

          <div className="flex items-center gap-4 mb-8 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{story.duration}</span>
            </div>
          </div>

          {/* Play Button */}
          <button
            onClick={() => onPlayStory(story)}
            className="btn-primary inline-flex items-center gap-2 mb-8"
          >
            {isCurrentStory && isPlaying ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
                Pause
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                {isCurrentStory ? 'Resume Listening' : 'Listen Now'}
              </>
            )}
          </button>

          {/* Description */}
          <div className="prose prose-gray max-w-none">
            <h2 className="font-serif text-xl font-semibold text-gray-900 mb-4">
              About this story
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {story.description}
            </p>
          </div>

          {/* Audio file info */}
          <div className="mt-8 p-4 bg-sage/50 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>Audio file:</strong>{' '}
              <code className="text-xs bg-white px-2 py-1 rounded">{story.audio}</code>
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Add your own audio file to the public folder to start listening.
            </p>
          </div>
        </div>
      </div>

      {/* Related Stories */}
      {relatedStories.length > 0 && (
        <div className="mt-16">
          <h2 className="font-serif text-2xl font-semibold text-gray-900 mb-6">
            More {categoryLabel}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedStories.map((relatedStory) => (
              <Link
                key={relatedStory.id}
                to={`/story/${relatedStory.id}`}
                className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="aspect-[3/4] bg-sage">
                  <img
                    src={relatedStory.cover}
                    alt={relatedStory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-serif font-medium text-gray-900 text-sm group-hover:text-terracotta transition-colors line-clamp-1">
                    {relatedStory.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {relatedStory.duration}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
