import express from 'express';
import UserRoutes from '../routes/UserRoutes.js';

const app = express();
const PORT = process.env.PORT || 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/user', UserRoutes);

app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`)
})