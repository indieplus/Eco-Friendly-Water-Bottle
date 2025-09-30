const morgan = require('morgan');

// Custom morgan token for request ID
morgan.token('reqId', (req) => req.id || 'unknown');

// Custom morgan token for response time
morgan.token('responseTime', (req, res) => {
  if (!req._startTime || !res._responseTime) {
    return '-';
  }
  const ms = res._responseTime - req._startTime;
  return `${ms.toFixed(2)}ms`;
});

// Custom format
const customFormat = ':reqId :method :url :status :responseTime :res[content-length] - :response-time ms';

module.exports = morgan(customFormat, {
  skip: (req, res) => {
    // Skip logging for health checks and metrics
    return req.url === '/api/health' || req.url === '/api/metrics';
  }
});