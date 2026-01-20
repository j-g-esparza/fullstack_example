import express from 'express';
import cors from 'cors';
import rootRouter from './routes/rootRoutes.js';
import todoRouter from './routes/todoRoutes.js';

const app = express();
const port = process.env.PORT || 3500;


// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/", rootRouter);
app.use("/api", todoRouter);

// Start the server on the specified port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
