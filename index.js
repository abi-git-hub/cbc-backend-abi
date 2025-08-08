import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import productRouter from './route/productRouter.js';
import userRouter from './route/userRouter.js';
import jwt, { decode } from 'jsonwebtoken';

const app = express();
app.use(bodyParser.json());

//set middleware................................................................................................
app.use(
    (req,res,next)=>{
        //print token in header.............................................................
        const tokenString = req.header("Authorization")
        if (tokenString != null){
            const token = tokenString.replace("Bearer ","")
            console.log(token)

            jwt.verify(token, "cbc-batch5-abirandi", 
                (err,decoded)=>{
                if (decoded != null){
                    console.log(decoded)

                    //request in added user informations......................................
                    req.user = decoded
                    next()
                }else{
                    console.log("invalid token")

                    //request in added user informations...............................................
                    res.status(403).json({
                        message : "Invalid token"
                    })
                }
            })
        } else{
            next()
        }
    }
)

mongoose.connect("mongodb+srv://admin:123@cluster0.pf2m30x.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(()=>{
    console.log('Connected to the database')
}).catch(()=>{
    console.log('Database connection fail')
})

//owP4RtzhtPW1Gxqj

//mongodb+srv://admin:123@cluster0.pf2m30x.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

app.use("/products", productRouter)
app.use("/users", userRouter)

app.listen(3000 , ()=> {
    console.log('server is running on port 3000')
})