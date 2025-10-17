const express = require('express');
const axios = require('axios');
const morgan = require('morgan');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const CAT_FACT_API = process.env.CAT_FACT_API || 'https://catfact.ninja/fact';

const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 1) * 60 * 1000, // minutes to ms
  max: parseInt(process.env.RATE_LIMIT_MAX) || 5,
  message: {
    status: 'error',
    message: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});



app.use(cors());

app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  next();
});


app.use(morgan(':date[iso] :method :url :status :response-time ms'));

app.use((req, res, next) => {
  console.log(`[LOG] Incoming request → ${req.method} ${req.originalUrl}`);
  next();
});


const userProfile = {
  email: "nzubenwanochieama@gmail.com",
  name: "Nwanochieama Nzube Damian",
  stack: "Node.js/Express"
};

const fallbackFact = "Cats sleep 70% of their lives — even when APIs are down 😸";

app.use(limiter);

app.get('/me', async (req, res, next) => {
  const timestamp = new Date().toISOString();

  try {
    const response = await axios.get(CAT_FACT_API, { timeout: 5000 });

    res.set({
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
   
    res.json({
      status: "success",
      user: userProfile,
      timestamp,
      fact: response.data.fact
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  const timestamp = new Date().toISOString();
  console.error(`[ERROR] ${timestamp} - ${error.message}`);

  let statusCode = 500;
  let message = "Internal server error";

  if (error.code === 'ECONNABORTED') {
    statusCode = 504;
    message = "Request to external API timed out";
  } else if (error.response) {
    statusCode = 502;
    message = `External API error (status ${error.response.status})`;
  } else if (error.request) {
    statusCode = 503;
    message = "No response from external API";
  }

  res.status(statusCode).json({
    status: "error",
    statusCode,
    message,
    timestamp,
    fact: fallbackFact
  });
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
