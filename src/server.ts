import cors from "cors";
import "dotenv/config"
import express from 'express';
import { router } from "./routes/routes";

const app = express();

app.use(express.json());
app.use(cors())
app.use(router);


app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
