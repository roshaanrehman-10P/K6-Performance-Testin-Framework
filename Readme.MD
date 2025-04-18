K6 Performance Testing Framework
================================

This is a modular and scalable performance testing framework built using K6 (https://k6.io/) to test API endpoints with GET, POST, PUT, and PATCH methods.
The framework uses reqres.in (https://reqres.in) as a sample API for demonstration purposes.

Features
--------
- Modular structure with separate test files per HTTP method
- Centralized configuration for base URL, virtual users, thresholds, and duration
- JSON-based test data separation
- Clean summary output from K6
- Easily extendable for more endpoints or scenarios

Folder Structure
----------------
K6-Performance-Testing-Framework/
│
├── config/
│   └── config.js              # Central configuration file
│
├── data/
│   ├── loginBody.json         # Request body for POST /login
│   ├── putBody.json           # Request body for PUT /users/2
│   └── patchBody.json         # Request body for PATCH /users/2
│
├── scripts/
│   ├── suite-all.js           # Entry point: runs all test files
│   ├── login-post.js          # POST /login test
│   ├── get-user.js            # GET /users/2 test
│   ├── put-user.js            # PUT /users/2 test
│   └── patch-user.js          # PATCH /users/2 test

Usage Instructions
------------------

1. Install K6:
   Download and install from https://k6.io/docs/getting-started/installation/

2. Run the test suite:
   > k6 run scripts/suite-all.js

3. Review the built-in K6 summary output for performance metrics.

Configuration
-------------
Edit `config/config.js` to change:
- Base URL (default: https://reqres.in/api)
- Virtual users (vus)
- Test duration
- Thresholds (e.g., p(95) response time)

Extending the Framework
------------------------
- Add new `.js` test files in the `scripts/` folder.
- Create corresponding JSON bodies (if needed) in the `data/` folder.
- Import and call the new test in `suite-all.js`.
