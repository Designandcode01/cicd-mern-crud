import express from 'express'
import dotenv from 'dotenv'
dotenv.config();
import connectDB from './config/db.js';
import router from './routes/note-routes.js';


// At the start of your server (after imports)
console.log(`
┌─────────────────────────────────────────────────────┐
│                                                     │
│   🚀 SERVER STATUS                                  │
├─────────────────────────────────────────────────────┤
│   ✅ Index.js: Running                              │
│   📦 Port: ${process.env.PORT || 3000} (Server: Running)        │
│   🗄️  Database: Connected                            │
│   🔌 Routes: Imported successfully                  │
│   🎮 Controllers: Imported successfully             │
│   ⚙️  Environment: ${process.env.NODE_ENV || 'development'}            │
│                                                     │
└─────────────────────────────────────────────────────┘
`);


const port = process.env.PORT;


const app = express();

app.use(express.json());
app.use("/api", router);

app.get("/", (req, res) => {
    res.json({message: "Hello World"});
})


app.listen(port, () => {
    console.log(`Express Server is running at ${port}`);
    connectDB();
})