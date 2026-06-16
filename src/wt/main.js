import os from 'os';
import { Worker } from 'worker_threads';
import { fileURLToPath } from 'url';
import path from 'path';
const cpuCount = os.cpus().length;
 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
 
const performCalculations = async () => {
 
  const promises = [];
 
for (let i = 0; i < cpuCount; i++) {
  promises.push(
    new Promise((resolve) => {
      const worker = new Worker(path.join(__dirname, 'worker.js'), {
        workerData: 10 + i
      });
 
      worker.on('message', (value) => {
        resolve({ status: 'resolved', data: value });
      });
 
      worker.on('error', () => {
        resolve({ status: 'error', data: null });
      });
    })
  );
}
 
const results = await Promise.all(promises);
console.log(results);
};
 
await performCalculations();