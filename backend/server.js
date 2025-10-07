const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to medicareDB
mongoose.connect('mongodb://127.0.0.1:27017/medicareDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected to medicareDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointment');
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
