import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/config.js';

export function  testGetUser() {
    console.log('Executing GET Request');
  const res = http.get(`${config.baseUrl}/users/2`);
  check(res, {
    'user fetched': (r) => r.status === 200,
  });
}
