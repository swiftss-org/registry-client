window.onload = function () {
  // If domain is not recognised, default to Tanzania
  var title = 'eRegistry Tz';
  var hostname = window.location.hostname;
  if (
    hostname === 'tz-registry.swiftss.org' ||
    hostname === 'tmh-registry-client.herokuapp.com'
  ) {
    // Tanzania
    title = 'eRegistry Tz';
  } else if (
    hostname === 'gh-registry.swiftss.org' ||
    hostname === 'tmh-registry-client-gh-6a64e51863f6.herokuapp.com'
  ) {
    // Ghana
    title = 'eRegistry Gh';
  } else if (
    hostname === 'sl-registry.swiftss.org' ||
    hostname === 'tmh-registry-client-sl.herokuapp.com'
  ) {
    // Sierra Leone
    title = 'eRegistry SL';
  } else if (
    hostname === 'test-registry.swiftss.org' ||
    hostname === 'tmh-registry-client-staging.herokuapp.com'
  ) {
    // Staging site
    title = 'eRegistry TEST SITE';
  } else if (hostname === 'localhost') {
    // Localhost
    title = 'eRegistry LOCALHOST';
  }
  document.title = title;
};
