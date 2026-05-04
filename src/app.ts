import express from 'express';
import usageRoutes from './routes/usage.routes';
const app = express();
app.use(express.json());
app.get("/",(req,res)=>{
    res.send("Welcome to the Billing System API");
});
app.use('/api', usageRoutes);
export default app;