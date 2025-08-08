import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

//all functions change to awit keyword use..................................................
export async function getProduct(req, res){
    try{

        //admin show all products.... customer shoe available products.....................
        if(isAdmin(req)){
            const products = await Product.find()
            res.json(products)
        }else{
            const products = await Product.find({isAvailable : true})
            res.json(products)
        }
        //..................................................................................
        
    }catch(err){
        res.json({
            message : "failed to get products",
            error : err
        })
    }
}

export function saveProduct(req, res){

    //all places include this can check is admin..........................................................
    if(!isAdmin(req)){
        res.status(403).json({
            message : "you are not authorized to add a product"
        })
        return
    }

    //user not have print unauthorized (danata user kenek innawad)........................................
        // if(req.user == null){
        //     req.status(403).json({
        //         message : "Unauthorized"
        //     })
        //     return  //this line ehata not print product.........
        // }

    //usege role eke admind.................
        // if(req.user.role != "admin"){
        //     req.status(403).json({
        //         message : "Unauthorized You need to be an admin"
        //     })
        //     return
        // }
        // console.log(req.body)

    const product = new Product(
        req.body
    );

    product.save()
        .then(()=>{
        res.json({
            message : "product added successfully"
        })
    }).catch(()=>{
        res.json({
            message : "failed to add product"
        })
    }) 
}

export async function deleteProduct(req,res){

    //delete product id (req.params.productId).............................

    if(isAdmin(req)){
        res.status(403).json({
            message : "you are not unauthorized to delete a product"
        })
        return
    }

    try{
        await Product.deleteOne({productId : req.params.productId})
            res.json({
            message : "product delete successfully"
        })
    }catch(err){
        res.status(500).json({
            message : "failed to delete product",
            error : err
        })
    }
    
}