import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/config.js';

const putBody = JSON.parse(open('../data/putBody.json'));

export function testPutUser() {
    console.log('Executing PUT Request');
  const res = http.put(`${config.baseUrl}/users/2`, JSON.stringify(putBody), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, {
    'user updated (PUT)': (r) => r.status === 200,
  });
  console.log('Completed PUT Request');
}

