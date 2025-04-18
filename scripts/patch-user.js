import http from 'k6/http';
import { check } from 'k6';
import { config } from '../config/config.js';

const patchBody = JSON.parse(open('../data/patchBody.json'));

export function testPatchUser() {
    console.log('Executing PATCH Request');
  const res = http.patch(`${config.baseUrl}/users/2`, JSON.stringify(patchBody), {
    headers: { 'Content-Type': 'application/json' },
  });

  check(res, {
    'user updated (PATCH)': (r) => r.status === 200,
  });
  console.log('Completed PATCH Request');
}

