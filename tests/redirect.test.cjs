const test = require("node:test");
const assert = require("node:assert/strict");
const config = require("../vercel.json");

test("all legacy shop paths redirect temporarily to the integrated store", () => {
  assert.deepEqual(config.redirects, [{
    source: "/",
    destination: "https://www.headarrow.com/merch",
    permanent: false,
  }, {
    source: "/:path*",
    destination: "https://www.headarrow.com/merch",
    permanent: false,
  }]);
});
