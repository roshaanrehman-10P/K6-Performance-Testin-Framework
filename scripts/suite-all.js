import { sleep } from 'k6';
import { config } from '../config/config.js';

import { testLogin } from './login-post.js';
import { testGetUser } from './get-user.js';
import { testPutUser } from './put-user.js';
import { testPatchUser } from './patch-user.js';

export let options = {
  vus: config.vus,
  duration: config.duration,
  thresholds: config.thresholds,
};

export default function () {
    console.log('Executing all scripts')
  testLogin();
  testGetUser();
  testPutUser();
  testPatchUser();
  console.log('Iteration Completed')

  sleep(1);
}

// export function handleSummary(data) {
//     const stats = data.metrics['http_req_duration'];
//     const checks = data.metrics['checks'];
  
//     const table = `
//     ┌───────────────────────────────┬──────────────┐
//     │ Metric                        │ Value        │
//     ├───────────────────────────────┼──────────────┤
//     │ Total Requests (http_reqs)    │ ${data.metrics['http_reqs'].count}        │
//     │ Passed Checks (%)             │ ${(checks.passes / checks.count * 100).toFixed(2)}%        │
//     │ Failed Checks (%)             │ ${(checks.fails / checks.count * 100).toFixed(2)}%        │
//     │ Avg Response Time             │ ${stats.avg.toFixed(2)} ms │
//     │ Min Response Time             │ ${stats.min.toFixed(2)} ms │
//     │ Max Response Time             │ ${stats.max.toFixed(2)} ms │
//     │ Std Deviation                 │ ${stats.stddev.toFixed(2)} ms │
//     │ p(90) Response Time           │ ${stats['p(90)'].toFixed(2)} ms │
//     │ p(95) Response Time           │ ${stats['p(95)'].toFixed(2)} ms │
//     │ p(99) Response Time           │ ${stats['p(99)'].toFixed(2)} ms │
//     └───────────────────────────────┴──────────────┘
//     `;
  
//     console.log('Hello Jee !!!!!!!!!!!!!')
//     console.log(table);
  
//     return {
//       'results/summary.json': JSON.stringify(data, null, 2),
//     };
//   }
  
