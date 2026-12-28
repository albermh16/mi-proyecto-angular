const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const { createServer } = require('../dist/server.js');

test('unknown routes return HTTP 404', async (t) => {
    const server = createServer().listen(0, '127.0.0.1');
    await once(server, 'listening');

    t.after(async () => {
        server.close();
        await once(server, 'close');
    });

    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/__smoke_test_not_found`);

    assert.equal(response.status, 404);
});
