import { Link } from 'react-router-dom';

export default function StoryCard({ story }) {
  const categoryLabel = story.category === 'classic' ? 'Classic' : 'Children';

  return (
    <Link
      to={`/story/${story.id}`}
      className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="aspect-[3/4] bg-sage relative overflow-hidden">
        <img
          src={story.cover}
          alt={story.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div
          className="absolute inset-0 hidden items-center justify-center bg-sage"
          style={{ display: 'none' }}
        >
          <svg className="w-16 h-16 text-terracotta/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-600 rounded-full">
            {categoryLabel}
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-serif font-semibold text-gray-900 group-hover:text-terracotta transition-colors line-clamp-1">
          {story.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          {story.author}
        </p>
        <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{story.duration}</span>
        </div>
      </div>
    </Link>
  );
}
