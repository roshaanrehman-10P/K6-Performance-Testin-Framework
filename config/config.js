export const config = {
    baseUrl: 'https://reqres.in/api',
    vus: 5,
    duration: '10s',
    thresholds: {
      http_req_duration: ['p(95)<700'],
    },
  };
  