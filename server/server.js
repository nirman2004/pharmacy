require("dotenv").config();
const express = require("express");
 
const app = express();
const cors = require('cors');


const connectDB = require("./utils/db");
const cookieParser = require("cookie-parser");
require("./cron/schedule");

const PORT = process.env.PORT || 5000;

// CORS configuration
const allowedOrigins = [
  'https://pharmacy-mu-lovat.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.CLIENT_URL
].filter(Boolean); // Remove undefined values

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200 // Some legacy browsers choke on 204
};

// Apply CORS middleware
app.use(cors(corsOptions));

// Explicitly handle preflight requests
app.options('*', cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/user", require("./routes/user.routes"));
app.use("/reminder", require("./routes/reminder.routes"));

app.use('/api/products', require('./routes/product.routes'))
// Default route
app.get("/", (req, res) => {
  res.send("Hello, Node.js Server!");
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
connectDB(process.env.MONGO_URI);
