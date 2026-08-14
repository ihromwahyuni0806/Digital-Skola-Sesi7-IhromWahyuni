const { describe } = require("mocha");
const assert = require("assert");
const { expect } = require("chai");

let token;

describe("Test Login", function () {
  it("POST - Login", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username: "admin",
          password: "admin",
        }),
      }
    );

    //  assert.strictEqual(response.status, 200);
    expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();
    
    expect(data.message).to.eql("Login successful");

    // Simpan Token
    token = data.token;
    
  });

  it("GET - Get User", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      }
    );

    //  assert.strictEqual(response.status, 200);
    expect(response.status).to.equal(200);

    // Mencetak Response Body
    const data = await response.json();

    //negative assert response body
    expect(data.users[0].username).to.eql("Hayatun");

  });

  it("POST - POSITIVE - add users ", async function (){
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${token}`,
        },
        method: "POST",
        body: JSON.stringify({
          username: "mimin",
          age: 10,
        }),
      }
    );

    //  assert.strictEqual(response.status, 201);
    expect(response.status).to.equal(201);

    const data = await response.json();

    //negative assert response body
    expect(data.age).to.eql(19);
    
  });

  it("POST - NEGATIVE - add users ", async function (){
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          'Authorization': `Bearer ${token}`,
        },
        method: "POST",
        body: JSON.stringify({
          username: "John Doe",
          age: 0,
        }),
      }
    );

    //  assert.strictEqual(response.status, 400);
    expect(response.status).to.equal(400);

    const data = await response.json();

    // positive assert message
    expect(data.message).to.eql("Age cannot be negative.");
    
    });
});