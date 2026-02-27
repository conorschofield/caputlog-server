import fs from 'fs';

const ca = fs.readFileSync("./certs/ca.crt");

export { ca };
