import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/config.js';

const loginBody = JSON.parse(open('../data/loginBody.json'));

export function testLogin() {
    console.log('Executing POST Request');
  const res = http.post(`${config.baseUrl}/login`, JSON.stringify(loginBody), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, {
    'login successful': (r) => r.status === 200 && r.body.includes('token'),
  });
  console.log('Completed POST Request');
}
