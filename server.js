require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Fix local DNS SRV resolution querySrv ECONNREFUSED issues
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Models
const User = require('./models/User');
const Post = require('./models/Post');
const Feedback = require('./models/Feedback');
const Contact = require('./models/Contact');
const Enrollment = require('./models/Enrollment');

// Seed Data
const { authors, posts } = require('./seedData');

// In-Memory Database Fallback Store (cloned to avoid mutating seedData)
const memoryStore = {
  users: JSON.parse(JSON.stringify(authors)),
  posts: JSON.parse(JSON.stringify(posts)),
  feedback: [],
  contact: [],
  enrollments: []
};

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static frontend files (index.html, style.css, app.js)

// Connect to MongoDB Atlas
mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(async () => {
    console.log('Connected to MongoDB Atlas successfully.');
    await seedDatabase();
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB Atlas:', err.message);
    console.warn('WARNING: Running server in IN-MEMORY DATABASE FALLBACK MODE.');
    console.warn('Likes, comments, bookmarks, enrollments, registrations, contacts, and feedback will work but will NOT persist across server restarts.');
  });

// Database Auto-Seeding function
async function seedDatabase() {
  try {
    // 1. Seed Authors/Users
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('No users found in database. Seeding author accounts...');
      await User.insertMany(authors);
      console.log('Authors seeded successfully.');
    }

    // 2. Seed Posts
    const postCount = await Post.countDocuments();
    if (postCount === 0) {
      console.log('No posts found in database. Seeding default publications...');
      await Post.insertMany(posts);
      console.log('Database successfully seeded with default publications!');
    }
  } catch (err) {
    console.error('Error seeding database:', err.message);
  }
}

// 1. POSTS ENDPOINTS

// Get all posts
app.get('/api/posts', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const list = await Post.find().sort({ createdAt: -1 });
      res.json(list);
    } else {
      const list = [...memoryStore.posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      res.json(list);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create post
app.post('/api/posts', async (req, res) => {
  try {
    const { title, body, authorId, category, tags } = req.body;
    if (!title || !body || !authorId || !category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const readTime = `${Math.max(3, Math.ceil(body.split(' ').length / 200))} Min`;
    const newId = 'p_' + Date.now();

    if (mongoose.connection.readyState === 1) {
      const newPost = new Post({
        _id: newId,
        title,
        body,
        authorId,
        category,
        tags: tags || [],
        readTime,
        likes: [],
        comments: [],
        createdAt: new Date()
      });
      await newPost.save();
      res.status(201).json(newPost);
    } else {
      const newPost = {
        _id: newId,
        title,
        body,
        authorId,
        category,
        tags: tags || [],
        readTime,
        likes: [],
        comments: [],
        createdAt: new Date()
      };
      memoryStore.posts.push(newPost);
      res.status(201).json(newPost);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit post
app.put('/api/posts/:id', async (req, res) => {
  try {
    const { title, body, category, tags } = req.body;
    if (mongoose.connection.readyState === 1) {
      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (title) post.title = title;
      if (body) {
        post.body = body;
        post.readTime = `${Math.max(3, Math.ceil(body.split(' ').length / 200))} Min`;
      }
      if (category) post.category = category;
      if (tags) post.tags = tags;

      await post.save();
      res.json(post);
    } else {
      const post = memoryStore.posts.find(p => p._id === req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (title) post.title = title;
      if (body) {
        post.body = body;
        post.readTime = `${Math.max(3, Math.ceil(body.split(' ').length / 200))} Min`;
      }
      if (category) post.category = category;
      if (tags) post.tags = tags;

      res.json(post);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete post
app.delete('/api/posts/:id', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const post = await Post.findByIdAndDelete(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      res.json({ success: true, message: 'Post deleted successfully' });
    } else {
      const idx = memoryStore.posts.findIndex(p => p._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: 'Post not found' });
      }
      memoryStore.posts.splice(idx, 1);
      res.json({ success: true, message: 'Post deleted successfully' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle Post Like
app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    if (mongoose.connection.readyState === 1) {
      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      const idx = post.likes.indexOf(username);
      if (idx === -1) {
        post.likes.push(username);
      } else {
        post.likes.splice(idx, 1);
      }

      await post.save();
      res.json(post);
    } else {
      const post = memoryStore.posts.find(p => p._id === req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (!post.likes) post.likes = [];
      const idx = post.likes.indexOf(username);
      if (idx === -1) {
        post.likes.push(username);
      } else {
        post.likes.splice(idx, 1);
      }
      res.json(post);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add comment to post
app.post('/api/posts/:id/comment', async (req, res) => {
  try {
    const { author, text } = req.body;
    if (!author || !text) {
      return res.status(400).json({ error: 'Author and text are required' });
    }

    if (mongoose.connection.readyState === 1) {
      const post = await Post.findById(req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      post.comments.push({ author, text, date: new Date() });
      await post.save();
      res.status(201).json(post);
    } else {
      const post = memoryStore.posts.find(p => p._id === req.params.id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }

      if (!post.comments) post.comments = [];
      const newComment = { author, text, date: new Date() };
      post.comments.push(newComment);
      res.status(201).json(post);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. USER AUTH ENDPOINTS

// Register
app.post('/api/users/register', async (req, res) => {
  try {
    const { fullName, username, email, mobile, password } = req.body;
    if (!fullName || !username || !email || !mobile || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (mongoose.connection.readyState === 1) {
      const existing = await User.findOne({ 
        $or: [
          { username: username.toLowerCase() },
          { email: email.toLowerCase() }
        ]
      });

      if (existing) {
        return res.status(400).json({ error: 'Username or email already registered' });
      }

      const newUser = new User({
        fullName,
        username: username.toLowerCase(),
        email: email.toLowerCase(),
        mobile,
        password,
        role: 'Reader',
        bookmarks: [],
        joinedAt: new Date()
      });

      await newUser.save();
      res.status(201).json(newUser);
    } else {
      const existing = memoryStore.users.find(u => 
        u.username === username.toLowerCase() || 
        u.email === email.toLowerCase()
      );

      if (existing) {
        return res.status(400).json({ error: 'Username or email already registered' });
      }

      const newUser = {
        fullName,
        username: username.toLowerCase(),
        email: email.toLowerCase(),
        mobile,
        password,
        role: 'Reader',
        bookmarks: [],
        joinedAt: new Date()
      };
      memoryStore.users.push(newUser);
      res.status(201).json(newUser);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email/Username and password are required' });
    }

    if (mongoose.connection.readyState === 1) {
      const matched = await User.findOne({
        $or: [
          { email: email.toLowerCase() },
          { username: email.toLowerCase() }
        ]
      });

      if (!matched || matched.password !== password) {
        return res.status(400).json({ error: 'Invalid email/username or password' });
      }

      res.json(matched);
    } else {
      const matched = memoryStore.users.find(u => 
        u.email === email.toLowerCase() || 
        u.username === email.toLowerCase()
      );

      if (!matched || matched.password !== password) {
        return res.status(400).json({ error: 'Invalid email/username or password' });
      }

      res.json(matched);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save Profile Updates
app.put('/api/users/:username', async (req, res) => {
  try {
    const { fullName, mobile, bio } = req.body;
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ username: req.params.username.toLowerCase() });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (fullName) user.fullName = fullName;
      if (mobile) user.mobile = mobile;
      if (bio !== undefined) user.bio = bio;

      await user.save();
      res.json(user);
    } else {
      const user = memoryStore.users.find(u => u.username === req.params.username.toLowerCase());
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (fullName) user.fullName = fullName;
      if (mobile) user.mobile = mobile;
      if (bio !== undefined) user.bio = bio;

      res.json(user);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. BOOKMARKS ENDPOINTS

// Get Bookmarks
app.get('/api/users/:username/bookmarks', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ username: req.params.username.toLowerCase() });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user.bookmarks);
    } else {
      const user = memoryStore.users.find(u => u.username === req.params.username.toLowerCase());
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user.bookmarks || []);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toggle Bookmark
app.post('/api/users/:username/bookmarks', async (req, res) => {
  try {
    const { postId } = req.body;
    if (!postId) {
      return res.status(400).json({ error: 'postId is required' });
    }

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ username: req.params.username.toLowerCase() });
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const idx = user.bookmarks.indexOf(postId);
      if (idx === -1) {
        user.bookmarks.push(postId);
      } else {
        user.bookmarks.splice(idx, 1);
      }

      await user.save();
      res.json(user.bookmarks);
    } else {
      const user = memoryStore.users.find(u => u.username === req.params.username.toLowerCase());
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (!user.bookmarks) user.bookmarks = [];
      const idx = user.bookmarks.indexOf(postId);
      if (idx === -1) {
        user.bookmarks.push(postId);
      } else {
        user.bookmarks.splice(idx, 1);
      }
      res.json(user.bookmarks);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. ENROLLMENTS ENDPOINTS

// Get Enrollments
app.get('/api/users/:username/enrollments', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const list = await Enrollment.find({ username: req.params.username.toLowerCase() }).sort({ date: -1 });
      res.json(list);
    } else {
      const list = memoryStore.enrollments
        .filter(e => e.username === req.params.username.toLowerCase())
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      res.json(list);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add Enrollment
app.post('/api/users/:username/enrollments', async (req, res) => {
  try {
    const { courseId, courseTitle, name, email, phone } = req.body;
    if (!courseId || !courseTitle || !name || !email || !phone) {
      return res.status(400).json({ error: 'Missing registration details' });
    }

    if (mongoose.connection.readyState === 1) {
      const existing = await Enrollment.findOne({
        username: req.params.username.toLowerCase(),
        courseId
      });

      if (existing) {
        return res.status(400).json({ error: 'Already enrolled in this course' });
      }

      const newEnroll = new Enrollment({
        courseId,
        courseTitle,
        username: req.params.username.toLowerCase(),
        name,
        email,
        phone,
        date: new Date()
      });

      await newEnroll.save();
      res.status(201).json(newEnroll);
    } else {
      const existing = memoryStore.enrollments.find(e => 
        e.username === req.params.username.toLowerCase() && 
        e.courseId === courseId
      );

      if (existing) {
        return res.status(400).json({ error: 'Already enrolled in this course' });
      }

      const newEnroll = {
        courseId,
        courseTitle,
        username: req.params.username.toLowerCase(),
        name,
        email,
        phone,
        date: new Date()
      };
      memoryStore.enrollments.push(newEnroll);
      res.status(201).json(newEnroll);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. FEEDBACK ENDPOINT
app.post('/api/feedback', async (req, res) => {
  try {
    const { name, email, rating, experience, suggestions } = req.body;
    if (!name || !email || !rating || !experience || !suggestions) {
      return res.status(400).json({ error: 'All feedback fields are required' });
    }

    if (mongoose.connection.readyState === 1) {
      const newFeedback = new Feedback({
        name,
        email,
        rating,
        experience,
        suggestions,
        date: new Date()
      });

      await newFeedback.save();
      res.status(201).json({ success: true, feedback: newFeedback });
    } else {
      const newFeedback = {
        name,
        email,
        rating,
        experience,
        suggestions,
        date: new Date()
      };
      memoryStore.feedback.push(newFeedback);
      res.status(201).json({ success: true, feedback: newFeedback });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 6. CONTACT ENDPOINT
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !phone || !subject || !message) {
      return res.status(400).json({ error: 'All contact fields are required' });
    }

    if (mongoose.connection.readyState === 1) {
      const newContact = new Contact({
        name,
        email,
        phone,
        subject,
        message,
        date: new Date()
      });

      await newContact.save();
      res.status(201).json({ success: true, message: newContact });
    } else {
      const newContact = {
        name,
        email,
        phone,
        subject,
        message,
        date: new Date()
      };
      memoryStore.contact.push(newContact);
      res.status(201).json({ success: true, message: newContact });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve frontend route fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Inkwell backend server is running on http://localhost:${PORT}`);
});
