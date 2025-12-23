const category = require('../../models/category')
const SubCategory = require('../../models/subcategory')
const childCategory = require('../../models/childcategory')
const products = require('../../models/products')

exports.categorylist = async (req, res) => {
  try {
    const categories = await category.find().sort({ createdAt: -1 })

    if (!categories) {
      return res.status(201).json({
        status: true,
        message: 'Categorys not found !!'
      })
    }

    return res.status(200).json({
      status: true,
      message: 'Category fetched successfully !!',
      data: categories
    });
  }
  catch (err) {
    console.log(err)
    return {
      status: false,
      message: 'Something went wrong !!'
    }
  }
}

exports.Subcategorylist = async (req, res) => {
  try {
    const { categoryId } = req.query;
    let filter = {};

    if (categoryId) {
      filter.categoryId = categoryId;
    }

    const subCategories = await SubCategory.find(filter)
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: 'SubCategory fetched successfully !!',
      data: subCategories
    });

  } catch (err) {
    console.log('List SubCategory Error:', err);
    return res.status(500).json({   
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.childCategoryList = async (req, res) => {
  try {
    const { categoryId, subCategoryId } = req.query;
    let filter = {};

    if (categoryId) {
      filter.categoryId = categoryId;
    }
    if (subCategoryId) {
      filter.subCategoryId = subCategoryId
    }

    const subCategories = await childCategory.find(filter)
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: 'ChildCategory fetched successfully !!',
      data: subCategories
    });

  } catch (err) {
    console.log('List SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
}

exports.productList = async (req, res) => {
  try {
    const {
      categoryId,
      subCategoryId,
      childCategoryId,
      newProduct
    } = req.query;

    let filter = {};


    if (categoryId) {
      filter.categoryId = categoryId;
    }

    if (subCategoryId) {
      filter.subCategoryId = subCategoryId;
    }

    if (childCategoryId) {
      filter.childCategoryId = childCategoryId;
    }


    if (newProduct === "true") {
      filter.newProduct = true;
    }
    if (newProduct === "false") {
      filter.newProduct = false;
    }

    const productList = await products.find(filter)
      .populate("categoryId", "name")
      .populate("subCategoryId", "name")
      .populate("childCategoryId", "name")
      .sort({ createdAt: -1 });

    const BASE_URL = process.env.BASE_URL

    const formattedProducts = productList.map(product => {
      const obj = product.toObject();
      obj.image = obj.image
        ? `${BASE_URL}/uploads/images/${obj.image}`
        : null;
      return obj;
    });

    return res.status(200).json({
      status: true,
      message: "Products fetched successfully !!",
      total: productList.length,
      data: formattedProducts
    });

  } catch (err) {
    console.log("Product List Error:", err);
    return res.status(500).json({
      status: false,
      message: "Something went wrong !!"
    });
  }
};

exports.productDetail = async (req, res) => {
  try {
    const { productId } = req.query;

    if (!productId) {
      return res.status(400).json({
        status: false,
        message: "ProductId is required !!"
      });
    }

    const product = await products.findById(productId)
      .populate("categoryId", "name")
      .populate("subCategoryId", "name")
      .populate("childCategoryId", "name");

    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Product not found !!"
      });
    }

    const BASE_URL = process.env.BASE_URL

    const formattedProduct = product.toObject();
    formattedProduct.image = formattedProduct.image
      ? `${BASE_URL}/uploads/images/${formattedProduct.image}`
      : null;

    return res.status(200).json({
      status: true,
      message: "Product details fetched successfully !!",
      data: formattedProduct
    });

  }
  catch (err) {
    console.log("Product Detail Error:", err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};
