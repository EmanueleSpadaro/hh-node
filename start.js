const { spawn } = require("child_process");

function msleep(n) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, n);
}

const hardhat = spawn("npx", ["hardhat", "node", "--port", "8888"], {
  stdio: "inherit",
});

var tcpPortUsed = require('tcp-port-used');

//Waits until tcpPortUsed is used 8888 and then starts the express server
tcpPortUsed.waitUntilUsed(8888, 1000, 30000)
  .then(() => {
    console.log("Hardhat node is running on port 8888");
    msleep(1000); // Wait a bit to ensure hardhat is fully up
    require("./express.js");
  })
  .catch(err => {
    console.error("Error starting Hardhat node:", err);
    hardhat.kill();
  });