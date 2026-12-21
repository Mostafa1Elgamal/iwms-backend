const test = require('node:test');
const assert = require('node:assert/strict');

// Smoke tests that run without a database connection.
// Requiring the controller registers the Mongoose model but does not connect.
test('auth controller exports register and login handlers', () => {
  const auth = require('../src/controllers/authController');
  assert.equal(typeof auth.register, 'function');
  assert.equal(typeof auth.login, 'function');
});

test('route modules load without a database', () => {
  for (const name of [
    'authRoutes',
    'jobOrders',
    'inventoryRoutes',
    'productionRoutes',
    'invoiceRoutes',
    'reportRoutes',
    'customerRoutes',
    'attendanceRoutes',
  ]) {
    const router = require(`../src/routes/${name}`);
    assert.equal(typeof router, 'function', `${name} should export an Express router`);
  }
});
