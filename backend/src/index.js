import express from 'express'
import dotenv from 'dotenv'
dotenv.config();
const port = process.env.PORT;


const app = express();

app.get("/", (req, res) => {
    res.json({message: "Hello World"});
})


app.listen(port, () => {
    console.log(`Express Server is running at ${port}`)
})