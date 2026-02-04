export default function CategoryPill({ category, isActive, onClick }) {
  return (
    <button
      onClick={() => onClick(category.id)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-terracotta text-white'
          : 'bg-white text-gray-600 hover:bg-sage'
      }`}
    >
      {category.label}
    </button>
  );
}
