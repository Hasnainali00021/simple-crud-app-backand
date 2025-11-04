import Product from "../models/product.models.js";


const getProducts = async (req, res) => {
    try{
       const products = await Product.find({});
        res.status(200).json(products);
    } catch(error){
        res.status(500).json({message: error.message});
    }
};


const getProduct = async (req,res) => {
     try{   
        const { id } = req.params;
        const products = await Product.findById(id);
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


const createProduct = async (req,res) => {
    try{
        const product = await Product.create(req.body);
        res.status(200).json({message: "Posted"});
    } catch(error){
        res.status(500).json({message: error.message});
    }
};


const updateProduct = async (req,res) => {
try {

        const product = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body,
            {new: true}
        );  // Whatever the user gave we want to update it with that

        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }

        const updatedProduct = await Product.findById(req.params.id);

        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


const deleteProduct = async (req,res) => {
 try {

        const product = await Product.findByIdAndDelete(req.params.id); 
        if(!product) {
            return res.status(404).json({message: "Product not found"});
        } 
        res.status(200).json({message: "Product deleted successfully"});
    }
    catch(error) {
        res.status(500).json({message: error.message});
    } 
};



export { getProducts, getProduct, createProduct, updateProduct, deleteProduct };


      