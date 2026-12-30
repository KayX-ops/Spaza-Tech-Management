// Run against the local demo only. Start a fresh server with npm start.
const assert = require("node:assert/strict");
const test = require("node:test");
const base = "http://127.0.0.1:3000/api/";
async function request(path, status = 200, method = "GET", body) {
  const response = await fetch(base + path, {
    method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
  });
  const text = await response.text();
  assert.equal(response.status, status, text.slice(0, 300));
  if (status < 300 && text) return JSON.parse(text);
}

test("Inventory and sales use the same records", async () => {
  const before = await request("sales/dashboard");
  assert.equal(before.demo, true, "Only run tests in temporary demo mode");
  const product = { code: "T" + Date.now(), supplier: "Test", name: "Tea",
    price: 12.5, quantity: 10, expiryDate: "2030-05-01" };
  const created = await request("products", 201, "POST", product);
  const path = "products/" + created.productID;
  await request("products", 400, "POST", product);
  const sell = quantity => ({ productID: created.productID, quantity });
  await request("sales", 400, "POST", sell(11));
  await request("sales", 400, "POST", sell(0));
  assert.equal((await request(path)).quantity, 10);
  const sale = await request("sales", 201, "POST", sell(2));
  assert.equal(sale.totalAmount, 25);
  assert.equal((await request(path)).quantity, 8);
  assert.ok((await request("sales")).some(row => row.saleID === sale.saleID && row.product.code === product.code));
  await request(path, 409, "DELETE");
  const extra = await request("products", 201, "POST", { ...product, code: product.code + "X" });
  await request("products/" + extra.productID, 204, "DELETE");
  const after = await request("sales/dashboard");
  assert.equal(after.totalProducts, before.totalProducts + 1);
  assert.equal(after.totalSales, before.totalSales + 1);
});
