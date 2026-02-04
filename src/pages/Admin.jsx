import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = '/api';

export default function Admin() {
  const { user, token, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingStory, setEditingStory] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'classic',
    duration: '',
    cover: '',
    audio: '',
    description: ''
  });

  // Check admin access
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/admin' } } });
      return;
    }
    if (user && !user.isAdmin) {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  // Fetch stories
  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await fetch(`${API_URL}/stories`);
      const data = await response.json();
      setStories(data.stories || []);
    } catch (err) {
      setError('Failed to fetch stories');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      author: '',
      category: 'classic',
      duration: '',
      cover: '',
      audio: '',
      description: ''
    });
    setEditingStory(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const url = editingStory
        ? `${API_URL}/stories/${editingStory.id}`
        : `${API_URL}/stories`;

      const response = await fetch(url, {
        method: editingStory ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to save story');
      }

      setSuccess(editingStory ? 'Story updated successfully' : 'Story created successfully');
      fetchStories();
      resetForm();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (story) => {
    setFormData({
      title: story.title,
      author: story.author,
      category: story.category,
      duration: story.duration,
      cover: story.cover,
      audio: story.audio,
      description: story.description
    });
    setEditingStory(story);
    setShowForm(true);
  };

  const handleDelete = async (storyId) => {
    if (!confirm('Are you sure you want to delete this story?')) {
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${API_URL}/stories/${storyId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete story');
      }

      setSuccess('Story deleted successfully');
      fetchStories();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user?.isAdmin) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Manage your audiobook collection
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="btn-primary flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New Story
        </button>
      </div>

      {/* Alerts */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}
      {success && (
        <div className="mb-6 p-4 bg-green-50 border border-green-100 rounded-lg">
          <p className="text-sm text-green-600">{success}</p>
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="mb-8 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-semibold text-gray-900">
              {editingStory ? 'Edit Story' : 'Add New Story'}
            </h2>
            <button
              onClick={resetForm}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  disabled={!!editingStory}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none disabled:bg-gray-100"
                  placeholder="The Little Prince"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Author *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
                  placeholder="Antoine de Saint-Exupéry"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
                >
                  <option value="classic">Classic Literature</option>
                  <option value="children">Children's Stories</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
                  placeholder="1h 42m"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Image Path
                </label>
                <input
                  type="text"
                  name="cover"
                  value={formData.cover}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
                  placeholder="/covers/my-book.jpg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Audio File Path
                </label>
                <input
                  type="text"
                  name="audio"
                  value={formData.audio}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
                  placeholder="/audio/my-book.mp3"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none resize-none"
                placeholder="A brief description of the story..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {editingStory ? 'Update Story' : 'Add Story'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Stories List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-serif text-lg font-semibold text-gray-900">
            All Stories ({stories.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-terracotta border-r-transparent" />
          </div>
        ) : stories.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500">No stories yet. Add your first story!</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {stories.map((story) => (
              <div key={story.id} className="p-4 flex items-center gap-4 hover:bg-gray-50">
                <div className="w-16 h-20 bg-sage rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={story.cover}
                    alt={story.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">
                    {story.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {story.author}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs px-2 py-0.5 bg-sage rounded-full text-gray-600">
                      {story.category === 'classic' ? 'Classic' : 'Children'}
                    </span>
                    <span className="text-xs text-gray-400">
                      {story.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(story)}
                    className="p-2 text-gray-400 hover:text-terracotta transition-colors"
                    title="Edit"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(story.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Delete"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Help text */}
      <div className="mt-8 p-4 bg-sage/50 rounded-lg">
        <h3 className="font-medium text-gray-900 mb-2">How to add audio files:</h3>
        <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
          <li>Place your audio files (.mp3) in the <code className="bg-white px-1 rounded">public/audio/</code> folder</li>
          <li>Place cover images in the <code className="bg-white px-1 rounded">public/covers/</code> folder</li>
          <li>Use paths like <code className="bg-white px-1 rounded">/audio/my-book.mp3</code> and <code className="bg-white px-1 rounded">/covers/my-book.jpg</code></li>
        </ol>
      </div>
    </div>
  );
}
