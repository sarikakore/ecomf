const categoryModel=require("../models/categoryModel")
const slugify=require("slugify")
const createCategoryController=async (req,res)=>{
    try{
        const {name}=req.body
        if(!name)
        {
            return res.status(401).send({
                message:"Name is required"
            })
        }
        const existingcategory=await categoryModel.findOne({name})
        if(existingcategory)
        {
            res.status(200).send({
                success:true,
                message:"Category already exists"
            })
        }
        const category=await new categoryModel({name,slug:slugify(name)}).save()
        res.status(201).send({
            success:true,
            message:"New category created successfully",
            category
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating category",
            error
        })
    }
}

const getAllCategoriesController=async (req,res)=>{
    try{
        const categories=await categoryModel.find({})
        res.status(200).send({
            success:true,
            message:"Got all categories",
            categories
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all categories",
            error
        })
    }
}

const getSingleCategoryController=async (req,res)=>{
    try{
        const category=await categoryModel.findOne(req.params)
        res.status(200).send({
            success:true,
            message:"Got single category",
            category
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while getting all categories",
            error
        })
    }
}

const updateCategoryController=async (req,res)=>{
    try{
        const {name}=req.body
        const {id}=req.params
        
        const category=await categoryModel.findByIdAndUpdate(id,{name,slug:slugify(name)},{new:true})
        res.status(201).send({
            success:true,
            message:"Category updated successfully",
            category
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while creating category",
            error
        })
    }
}

const deleteCategoryController=async (req,res)=>{
    try{
        const {id}=req.params
        
        const category=await categoryModel.findByIdAndDelete(id)
        res.status(201).send({
            success:true,
            message:"Category deleted successfully",
            category
        })

    }catch(error)
    {
        res.status(500).send({
            success:false,
            message:"Error while deleting category",
            error
        })
    }
}

module.exports={createCategoryController,getAllCategoriesController,getSingleCategoryController,updateCategoryController,deleteCategoryController}