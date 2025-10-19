const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Employee = require('./models/Employee'); // Assuming you have this model defined

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect( "mongodb+srv://manikantanikhil5:Mespop_10@cluster0.iewjpxq.mongodb.net/?retryWrites=true" );
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
    console.log('Connected to MongoDB');
});

app.post('/register', (req,res)=>{
    console.log("am i entering the body?");
    Employee.create(req.body)
    .then(data=>{
        console.log(data);
        res.json(data);
    })
    .catch((err)=>{
        res.json(err);
    });

})
app.post('/login', (req,res)=>{
    console.log("am i entering the login?");
    const {email, password}= req.body;
    Employee.findOne({email:email})
    .then((user)=>{
        if(user){

            if(user.password===password){
                res.json("success")
            }
            else{
                res.json("invalid password");
            }
        }
        else{
            res.json("enter valid email");
        }
    })

})

app.listen(3000, () => {
    console.log('Server is running on port 3000');


});