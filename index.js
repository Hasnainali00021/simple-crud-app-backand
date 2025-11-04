import express from 'express'
import mongoose from 'mongoose';
import productRoute from './routes/product.route.js';
const app = express()

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api/products', productRoute);



app.get('/', (req,res) => {
    res.send("Hello from Node API Server Updated");
});



mongoose.connect("mongodb+srv://hasnainali00021_db_user:bfBw0x3aUx4laApy@cluster0.7v3sfsm.mongodb.net/Node-API?appName=Cluster0")
.then(()=> {
    console.log("Database Connected");
    app.listen(3000, () => {
    console.log("Server running on port 3000");
});
})
.catch(()=> {
    console.log("Connection Failed");
})