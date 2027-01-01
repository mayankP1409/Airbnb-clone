//core module
require("dotenv").config();
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const path  = require('path')
//extrnal module
const express = require('express');
const session = require('express-session')
const MongoDBStore = require('connect-mongodb-session')(session);
const DB_PATH = process.env.MONGO_URI;
const User = require('./models/user');


// local module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const authRouter = require("./routes/authRouter")
const rootDir = require("./utils/pathutil");
const errorcontroller = require("./controllers/error")
const {mongoConnect} = require('./utils/databaseUtil')
const {default: mongoose } = require('mongoose');

const app = express();

app.set('view engine' , 'ejs');
app.set('views' , 'views');


const store = new MongoDBStore({
    uri: DB_PATH,
    collection:'sessions'
});


app.use(express.urlencoded());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: store
}))
// app.use((req , res , next) => {
//         console.log("Session:", req.session);
//     console.log("isLoggedIn:", req.session.isLoggedIn);
//     // console.log("cookie check middleware" , req.get('cookie'));
//     req.isLoggedIn = req.session.isLoggedIn
//     next();
// })

app.use((req, res, next) => {
    console.log("Middleware Session ID:", req.sessionID);
    console.log("Session:", req.session);
    console.log("isLoggedIn:", req.session.isLoggedIn);

    req.isLoggedIn = req.session.isLoggedIn;
    next();
});




app.use(authRouter)
app.use(storeRouter)
app.use("/host",(req,res, next) => {
    if(req.isLoggedIn){
        next();
    }else{
        res.redirect("/login");
    }
});
app.use("/host",hostRouter)

app.use(express.static(path.join(rootDir , 'public')))

app.use(errorcontroller.errorpage)


const PORT = 3000;

mongoose.connect(DB_PATH).then(() => {
    console.log('Connected to Mongo');
    console.log('Database:', mongoose.connection.name);
    console.log('Collection:', User.collection.name);
    app.listen(PORT,() =>{
        console.log(`Server running on address http://localhost:${PORT}`);
    });
}).catch(err =>{
    console.log('Error while connecting to Mongo', err);
});