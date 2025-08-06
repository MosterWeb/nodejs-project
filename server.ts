import express from 'express';
import router from './routes';

const server = express();

server.use("/api", router);

export default server;
// Llamar al com´piladro 
//npx tsc