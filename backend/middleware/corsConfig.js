const cors = require('cors');

const clientUrl = 'http://localhost:3000';

const corsOptions = cors({
  origin: clientUrl,
  credentials: true
});

module.exports = corsOptions;
