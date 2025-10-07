const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const app = express();
app.use(cors());
app.use(express.json());

const uri = 'mongodb+srv://suryakondisetti564_db_user:0j2Wl4yNbEstRLhj@cluster0.xjqcnr3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected'))
  .catch(console.error);

const curriculumItemSchema = new mongoose.Schema({
  title: String,
  content: String,
  videoUrl: String
});

const courseSchema = new mongoose.Schema({
  _id: String, 
  title: String,
  description: String,
  price: Number,
  image: String,
  attendees: String,
  companies: [String],
  curriculum: [curriculumItemSchema],
  requirements: [String],
  features: [String],
  duration: String,
  category: String,
  rating: Number,
  lessons: Number,
  author: String,
  originalPrice: Number,
  level: String,
  tags: [String],
  durationHours: Number
});
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

app.post('/api/register', async (req, res) => {
  const { fullName, email, mobileNumber, password } = req.body;
  if (!fullName || !email || !mobileNumber || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: "Email already registered" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, mobileNumber, passwordHash });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ userId: user._id }, "your_jwt_secret", { expiresIn: "1h" });
    res.json({ token, email: user.email, fullName: user.fullName });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

const Course = mongoose.model('Course', courseSchema);

const freeCourseSchema = new mongoose.Schema({
  category: String,
  title: String,
  imageUrl: String,
  rating: Number,
  reviewCount: Number,
  lessons: Number,
  author: String,
});

const FreeCourse = mongoose.model('FreeCourse', freeCourseSchema);


app.get('/api/courses', async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

app.get('/api/courses/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (course) res.json(course);
  else res.status(404).json({ message: 'Course not found' });
});

app.post('/api/courses', async (req, res) => {
  try {
    const newCourse = new Course(req.body);
    const savedCourse = await newCourse.save();
    res.status(201).json(savedCourse);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});

app.post('/api/courses/bulk', async (req, res) => {
  try {
    const courses = req.body;
    const insertedCourses = await Course.insertMany(courses);
    res.status(201).json(insertedCourses);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});


app.get('/api/freecourses', async (req, res) => {
  try {
    const freeCourses = await FreeCourse.find();
    res.json(freeCourses);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/freecourses', async (req, res) => {
  try {
    const newFreeCourse = new FreeCourse(req.body);
    const savedFreeCourse = await newFreeCourse.save();
    res.status(201).json(savedFreeCourse);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});


app.post('/api/freecourses/bulk', async (req, res) => {
  try {
    const freeCourses = req.body;
    const inserted = await FreeCourse.insertMany(freeCourses);
    res.status(201).json(inserted);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});
const faqSchema = new mongoose.Schema({
  question: String,
  answer: String,
  expanded: Boolean
});

const Faq = mongoose.model('Faq', faqSchema);


app.get('/api/faqs', async (req, res) => {
  try {
    const faqs = await Faq.find();
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


app.post('/api/faqs', async (req, res) => {
  try {
    const newFaq = new Faq(req.body);
    const savedFaq = await newFaq.save();
    res.status(201).json(savedFaq);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});

app.post('/api/faqs/bulk', async (req, res) => {
  try {
    const faqs = req.body;  // Expect array of FAQ objects
    const insertedFaqs = await Faq.insertMany(faqs);
    res.status(201).json(insertedFaqs);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});
const storySchema = new mongoose.Schema({
  quote: String,
  name: String,
  role: String,
  imageUrl: String,
});

const Story = mongoose.model('Story', storySchema);

app.get('/api/successstories', async (req, res) => {
  try {
    const stories = await Story.find();
    res.json(stories);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

app.post('/api/successstories', async (req, res) => {
  try {
    const newStory = new Story(req.body);
    const savedStory = await newStory.save();
    res.status(201).json(savedStory);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});


app.post('/api/successstories/bulk', async (req, res) => {
  try {
    const stories = req.body;
    const insertedStories = await Story.insertMany(stories);
    res.status(201).json(insertedStories);
  } catch (error) {
    res.status(400).json({ message: 'Bad request', error });
  }
});


const PORT = 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

