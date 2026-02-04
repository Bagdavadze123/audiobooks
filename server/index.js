import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'audiobook-secret-key-change-in-production';
const USERS_FILE = join(__dirname, 'users.json');
const STORIES_FILE = join(__dirname, 'stories.json');

// Default stories data
const defaultStories = [
  {
    id: "little-prince",
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    category: "classic",
    duration: "1h 42m",
    cover: "/covers/little-prince.jpg",
    audio: "/audio/little-prince.mp3",
    description: "A poetic tale about a pilot stranded in the desert who meets a young prince fallen to Earth from a tiny asteroid. Through their conversations, the prince shares wisdom about love, loss, and what truly matters in life. A timeless story that speaks to the child in all of us."
  },
  {
    id: "alice-wonderland",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    category: "children",
    duration: "2h 15m",
    cover: "/covers/alice-wonderland.jpg",
    audio: "/audio/alice-wonderland.mp3",
    description: "Follow Alice down the rabbit hole into a fantastical world where nothing is quite as it seems. Meet the Cheshire Cat, the Mad Hatter, and the Queen of Hearts in this beloved classic that has enchanted readers for over 150 years."
  },
  {
    id: "pride-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "classic",
    duration: "11h 35m",
    cover: "/covers/pride-prejudice.jpg",
    audio: "/audio/pride-prejudice.mp3",
    description: "The spirited Elizabeth Bennet meets the proud Mr. Darcy in this witty and romantic tale of manners, misunderstandings, and the transformative power of love. Jane Austen's masterpiece remains as fresh and engaging as when it was first published."
  },
  {
    id: "peter-rabbit",
    title: "The Tale of Peter Rabbit",
    author: "Beatrix Potter",
    category: "children",
    duration: "12m",
    cover: "/covers/peter-rabbit.jpg",
    audio: "/audio/peter-rabbit.mp3",
    description: "The mischievous Peter Rabbit disobeys his mother and sneaks into Mr. McGregor's garden. A charming tale of adventure and consequence that has delighted young listeners for generations."
  },
  {
    id: "great-gatsby",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "classic",
    duration: "4h 49m",
    cover: "/covers/great-gatsby.jpg",
    audio: "/audio/great-gatsby.mp3",
    description: "In the summer of 1922, Nick Carraway moves to Long Island and becomes drawn into the mysterious world of his neighbor Jay Gatsby. A haunting portrait of the American Dream and its discontents."
  },
  {
    id: "velveteen-rabbit",
    title: "The Velveteen Rabbit",
    author: "Margery Williams",
    category: "children",
    duration: "25m",
    cover: "/covers/velveteen-rabbit.jpg",
    audio: "/audio/velveteen-rabbit.mp3",
    description: "A stuffed rabbit longs to become real through the love of his owner. This tender story explores themes of love, transformation, and what it truly means to be real."
  }
];

// Middleware
app.use(cors());
app.use(express.json());

// Helper functions for user storage
function getUsers() {
  if (!existsSync(USERS_FILE)) {
    writeFileSync(USERS_FILE, JSON.stringify([]));
    return [];
  }
  const data = readFileSync(USERS_FILE, 'utf-8');
  return JSON.parse(data);
}

function saveUsers(users) {
  writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function findUserByEmail(email) {
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

function findUserById(id) {
  const users = getUsers();
  return users.find(u => u.id === id);
}

// Helper functions for stories storage
function getStories() {
  if (!existsSync(STORIES_FILE)) {
    writeFileSync(STORIES_FILE, JSON.stringify(defaultStories, null, 2));
    return defaultStories;
  }
  const data = readFileSync(STORIES_FILE, 'utf-8');
  return JSON.parse(data);
}

function saveStories(stories) {
  writeFileSync(STORIES_FILE, JSON.stringify(stories, null, 2));
}

// Auth middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = decoded;
    next();
  });
}

// Admin middleware
function requireAdmin(req, res, next) {
  const user = findUserById(req.user.id);
  if (!user || !user.isAdmin) {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// Routes

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user exists
    if (findUserByEmail(email)) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user - first user becomes admin
    const users = getUsers();
    const isFirstUser = users.length === 0;

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      isAdmin: isFirstUser,
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    saveUsers(users);

    // Generate token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        isAdmin: newUser.isAdmin
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin || false
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  const user = findUserById(req.user.id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin || false
    }
  });
});

// Update user profile
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { name } = req.body;
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === req.user.id);

    if (userIndex === -1) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (name) {
      users[userIndex].name = name;
    }

    saveUsers(users);

    res.json({
      message: 'Profile updated',
      user: {
        id: users[userIndex].id,
        name: users[userIndex].name,
        email: users[userIndex].email,
        isAdmin: users[userIndex].isAdmin || false
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// ========== Stories API ==========

// Get all stories (public)
app.get('/api/stories', (req, res) => {
  const stories = getStories();
  res.json({ stories });
});

// Get single story (public)
app.get('/api/stories/:id', (req, res) => {
  const stories = getStories();
  const story = stories.find(s => s.id === req.params.id);

  if (!story) {
    return res.status(404).json({ error: 'Story not found' });
  }

  res.json({ story });
});

// Create story (admin only)
app.post('/api/stories', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { title, author, category, duration, cover, audio, description } = req.body;

    // Validation
    if (!title || !author || !category) {
      return res.status(400).json({ error: 'Title, author, and category are required' });
    }

    const stories = getStories();

    // Generate ID from title
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check for duplicate ID
    if (stories.some(s => s.id === id)) {
      return res.status(400).json({ error: 'A story with a similar title already exists' });
    }

    const newStory = {
      id,
      title,
      author,
      category,
      duration: duration || 'Unknown',
      cover: cover || '/covers/default.jpg',
      audio: audio || `/audio/${id}.mp3`,
      description: description || ''
    };

    stories.push(newStory);
    saveStories(stories);

    res.status(201).json({
      message: 'Story created successfully',
      story: newStory
    });
  } catch (error) {
    console.error('Create story error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update story (admin only)
app.put('/api/stories/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const stories = getStories();
    const storyIndex = stories.findIndex(s => s.id === req.params.id);

    if (storyIndex === -1) {
      return res.status(404).json({ error: 'Story not found' });
    }

    const { title, author, category, duration, cover, audio, description } = req.body;

    if (title) stories[storyIndex].title = title;
    if (author) stories[storyIndex].author = author;
    if (category) stories[storyIndex].category = category;
    if (duration) stories[storyIndex].duration = duration;
    if (cover) stories[storyIndex].cover = cover;
    if (audio) stories[storyIndex].audio = audio;
    if (description !== undefined) stories[storyIndex].description = description;

    saveStories(stories);

    res.json({
      message: 'Story updated successfully',
      story: stories[storyIndex]
    });
  } catch (error) {
    console.error('Update story error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete story (admin only)
app.delete('/api/stories/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const stories = getStories();
    const storyIndex = stories.findIndex(s => s.id === req.params.id);

    if (storyIndex === -1) {
      return res.status(404).json({ error: 'Story not found' });
    }

    const deletedStory = stories.splice(storyIndex, 1)[0];
    saveStories(stories);

    res.json({
      message: 'Story deleted successfully',
      story: deletedStory
    });
  } catch (error) {
    console.error('Delete story error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
