const http = require('http');
const https = require('https');
const { performance } = require('perf_hooks');

class StressTester {
  constructor(baseUrl = 'http://localhost:5000', concurrency = 1000) {
    this.baseUrl = baseUrl;
    this.concurrency = concurrency;
    this.results = {
      totalRequests: 0,
      successfulRequests: 0,
      failedRequests: 0,
      responseTimes: [],
      errors: []
    };
  }

  async makeRequest(endpoint, method = 'GET', data = null) {
    return new Promise((resolve) => {
      const startTime = performance.now();
      const url = new URL(endpoint, this.baseUrl);
      
      const options = {
        hostname: url.hostname,
        port: url.port || (url.protocol === 'https:' ? 443 : 80),
        path: url.pathname + url.search,
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'Stress-Test/1.0'
        }
      };

      if (data) {
        const jsonData = JSON.stringify(data);
        options.headers['Content-Length'] = Buffer.byteLength(jsonData);
      }

      const client = url.protocol === 'https:' ? https : http;
      
      const req = client.request(options, (res) => {
        const endTime = performance.now();
        const responseTime = endTime - startTime;
        
        let responseData = '';
        res.on('data', (chunk) => {
          responseData += chunk;
        });
        
        res.on('end', () => {
          this.results.totalRequests++;
          this.results.responseTimes.push(responseTime);
          
          if (res.statusCode >= 200 && res.statusCode < 300) {
            this.results.successfulRequests++;
          } else {
            this.results.failedRequests++;
            this.results.errors.push({
              endpoint,
              statusCode: res.statusCode,
              responseTime,
              error: `HTTP ${res.statusCode}`
            });
          }
          
          resolve({
            statusCode: res.statusCode,
            responseTime,
            success: res.statusCode >= 200 && res.statusCode < 300
          });
        });
      });

      req.on('error', (error) => {
        const endTime = performance.now();
        const responseTime = endTime - startTime;
        
        this.results.totalRequests++;
        this.results.failedRequests++;
        this.results.responseTimes.push(responseTime);
        this.results.errors.push({
          endpoint,
          statusCode: 0,
          responseTime,
          error: error.message
        });
        
        resolve({
          statusCode: 0,
          responseTime,
          success: false,
          error: error.message
        });
      });

      req.setTimeout(5000, () => {
        req.destroy();
        const endTime = performance.now();
        const responseTime = endTime - startTime;
        
        this.results.totalRequests++;
        this.results.failedRequests++;
        this.results.responseTimes.push(responseTime);
        this.results.errors.push({
          endpoint,
          statusCode: 0,
          responseTime,
          error: 'Request timeout'
        });
        
        resolve({
          statusCode: 0,
          responseTime,
          success: false,
          error: 'Request timeout'
        });
      });

      if (data) {
        req.write(JSON.stringify(data));
      }
      
      req.end();
    });
  }

  async runConcurrentRequests(endpoints) {
    const promises = [];
    
    for (let i = 0; i < this.concurrency; i++) {
      const endpoint = endpoints[i % endpoints.length];
      promises.push(this.makeRequest(endpoint));
    }
    
    return Promise.all(promises);
  }

  calculateStats() {
    const responseTimes = this.results.responseTimes;
    const sortedTimes = responseTimes.sort((a, b) => a - b);
    
    return {
      totalRequests: this.results.totalRequests,
      successfulRequests: this.results.successfulRequests,
      failedRequests: this.results.failedRequests,
      successRate: (this.results.successfulRequests / this.results.totalRequests * 100).toFixed(2),
      averageResponseTime: (responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length).toFixed(2),
      minResponseTime: Math.min(...responseTimes).toFixed(2),
      maxResponseTime: Math.max(...responseTimes).toFixed(2),
      p50ResponseTime: sortedTimes[Math.floor(sortedTimes.length * 0.5)].toFixed(2),
      p95ResponseTime: sortedTimes[Math.floor(sortedTimes.length * 0.95)].toFixed(2),
      p99ResponseTime: sortedTimes[Math.floor(sortedTimes.length * 0.99)].toFixed(2),
      requestsPerSecond: (this.results.totalRequests / (Math.max(...responseTimes) / 1000)).toFixed(2)
    };
  }

  async runStressTest() {
    console.log(`🚀 Starting stress test with ${this.concurrency} concurrent requests...`);
    console.log(`📡 Target: ${this.baseUrl}`);
    console.log('');

    const startTime = performance.now();

    // Test endpoints
    const endpoints = [
      '/api/health',
      '/api/products',
      '/api/products/1',
      '/api/newsletter/subscribe',
      '/api/analytics/events'
    ];

    // Run stress test
    await this.runConcurrentRequests(endpoints);

    const endTime = performance.now();
    const totalTime = (endTime - startTime) / 1000;

    const stats = this.calculateStats();

    console.log('📊 STRESS TEST RESULTS');
    console.log('='.repeat(50));
    console.log(`⏱️  Total Test Time: ${totalTime.toFixed(2)}s`);
    console.log(`📈 Total Requests: ${stats.totalRequests}`);
    console.log(`✅ Successful Requests: ${stats.successfulRequests}`);
    console.log(`❌ Failed Requests: ${stats.failedRequests}`);
    console.log(`📊 Success Rate: ${stats.successRate}%`);
    console.log('');
    console.log('⏱️  RESPONSE TIME STATISTICS');
    console.log('-'.repeat(30));
    console.log(`📊 Average: ${stats.averageResponseTime}ms`);
    console.log(`📊 Min: ${stats.minResponseTime}ms`);
    console.log(`📊 Max: ${stats.maxResponseTime}ms`);
    console.log(`📊 P50: ${stats.p50ResponseTime}ms`);
    console.log(`📊 P95: ${stats.p95ResponseTime}ms`);
    console.log(`📊 P99: ${stats.p99ResponseTime}ms`);
    console.log(`📊 Requests/sec: ${stats.requestsPerSecond}`);
    console.log('');

    // Check if requirements are met
    const requirementsMet = {
      under200ms: parseFloat(stats.p95ResponseTime) < 200,
      noErrors: stats.failedRequests === 0,
      highThroughput: parseFloat(stats.requestsPerSecond) > 100
    };

    console.log('🎯 REQUIREMENTS CHECK');
    console.log('-'.repeat(30));
    console.log(`✅ <200ms Response Time: ${requirementsMet.under200ms ? 'PASS' : 'FAIL'} (P95: ${stats.p95ResponseTime}ms)`);
    console.log(`✅ No Errors: ${requirementsMet.noErrors ? 'PASS' : 'FAIL'} (${stats.failedRequests} errors)`);
    console.log(`✅ High Throughput: ${requirementsMet.highThroughput ? 'PASS' : 'FAIL'} (${stats.requestsPerSecond} req/s)`);
    console.log('');

    if (requirementsMet.under200ms && requirementsMet.noErrors) {
      console.log('🎉 ALL REQUIREMENTS MET! System is ready for production.');
    } else {
      console.log('⚠️  Some requirements not met. Consider optimization.');
    }

    // Show top errors if any
    if (this.results.errors.length > 0) {
      console.log('❌ TOP ERRORS');
      console.log('-'.repeat(30));
      const errorCounts = {};
      this.results.errors.forEach(error => {
        const key = `${error.endpoint} - ${error.error}`;
        errorCounts[key] = (errorCounts[key] || 0) + 1;
      });
      
      Object.entries(errorCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 5)
        .forEach(([error, count]) => {
          console.log(`   ${error}: ${count} times`);
        });
    }

    return stats;
  }
}

// Run the stress test
if (require.main === module) {
  const tester = new StressTester('http://localhost:5000', 1000);
  tester.runStressTest().catch(console.error);
}

module.exports = StressTester;