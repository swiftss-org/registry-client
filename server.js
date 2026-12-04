/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path');

const express = require('express');
const helmet = require('helmet');

const serverPort = process.env.PORT || 3001;
const environment = process.env.NODE_ENV || 'development';

function getOrigin(rawUrl) {
  if (!rawUrl) return null;
  try {
    return new URL(rawUrl).origin;
  } catch {
    return null;
  }
}

const connectSrc = ["'self'"];
const apiOrigin = getOrigin(process.env.REACT_APP_API_BASE_URL);
if (apiOrigin) {
  connectSrc.push(apiOrigin);
}
if (process.env.CSP_CONNECT_SRC) {
  process.env.CSP_CONNECT_SRC.split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((origin) => connectSrc.push(origin));
}
if (environment !== 'production') {
  connectSrc.push('http://localhost:8000');
}

// construct a mini server
const app = express();

if (environment === 'production') {
  app.set('trust proxy', 1);
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        fontSrc: ["'self'", 'data:'],
        connectSrc,
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: environment === 'production' ? [] : null,
      },
    },
    frameguard: { action: 'deny' },
    noSniff: true,
    referrerPolicy: {
      policy: ['no-referrer', 'strict-origin-when-cross-origin'],
    },
    hsts:
      environment === 'production'
        ? { maxAge: 63072000, includeSubDomains: true }
        : false,
  })
);

// we force a redirect to "https://" only during production
if (environment === 'production') {
  app.use(function (req, res, next) {
    if (req.headers['x-forwarded-proto'] !== 'https') {
      return res.redirect(`https://${req.hostname}${req.url}`);
    }
    next();
  });
}

// allow static assets to be served from the /build folder. Only HTML will be served from there,
// the rest will be served from the CDN
app.use(express.static(path.join(path.resolve(), 'build')));

// resolve all requests to the index.html file
// eslint-disable-next-line
app.get(/.*/, function (req, res) {
  res.sendFile(path.join(path.resolve(), 'build/index.html'));
});

// initialize server
app.listen(serverPort, function () {
  console.log(`Listening on port ${serverPort}`);
});
