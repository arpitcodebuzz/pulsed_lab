const Product = require('../../models/products');
const path = require('path')
const fs = require('fs')

exports.add = async (req, res) => {
  try {
    const { title, description, categoryId, subCategoryId, childCategoryId, newProduct } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !description || !categoryId || !image) {
      return res.status(400).json({
        status: false,
        message: 'All fields are required !!'
      });
    }

    const product = await Product.create({
      title,
      description,
      categoryId,
      subCategoryId: subCategoryId || null,
      childCategoryId: childCategoryId || null,
      image,
      newProduct: newProduct || false
    });

    return res.status(201).json({
      status: true,
      message: 'Product added successfully !!'
    });

  } catch (err) {
    console.log('Create Product Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.list = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name')
      .populate('childCategoryId', 'name')
      .sort({ createdAt: -1 });

    const BASE_URL = process.env.BASE_URL || 'http://localhost:2000';

    const formattedProducts = products.map(product => {
      const obj = product.toObject();
      obj.image = obj.image
        ? `${BASE_URL}/uploads/images/${obj.image}`
        : null;
      return obj;
    });

    return res.status(200).json({
      status: true,
      message: 'Product fetched successfully !!',
      data: formattedProducts,
    });

  } catch (err) {
    console.log('List Products Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id)
      .populate('categoryId', 'name')
      .populate('subCategoryId', 'name')
      .populate('childCategoryId', 'name');

    if (!product) {
      return res.status(404).json({
        status: false,
        message: 'Product not found !!'
      });
    }

    const BASE_URL = process.env.BASE_URL || `http://localhost:${process.env.PORT}`;

    const productObj = product.toObject();
    productObj.image = productObj.image
      ? `${BASE_URL}/uploads/images/${productObj.image}`
      : null;

    return res.status(200).json({
      status: true,
      message: 'Product fetched successfully !!',
      data: productObj
    });

  } catch (err) {
    console.log('Get Product Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, newProduct } = req.body;
    const image = req.file ? req.file.filename : null;

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({
        status: false,
        message: 'Product not found !!'
      });
    }

    if (image && existingProduct.image) {
      let filename = existingProduct.image;

      const oldImagePath = path.join(process.cwd(), 'public/uploads/images', filename);

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
        // console.log('Old image deleted:', oldImagePath);
      } else {
        console.log('Old image not found at path:', oldImagePath);
      }
    }


    const updateData = {
      title,
      description,
      newProduct
    };
    if (image) updateData.image = image;

    const product = await Product.findByIdAndUpdate(id, updateData, { new: true });

    return res.status(200).json({
      status: true,
      message: 'Product updated successfully !!',
    });

  } catch (err) {
    console.log('Update Product Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) return res.status(404).json({
      status: false,
      message: 'Product not found !!'
    });

    if (product.image) {
      let filename = product.image;

      const oldImagePath = path.join(process.cwd(), 'public/uploads/images', filename);

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
        // console.log('Old image deleted:', oldImagePath);
      } else {
        console.log('Old image not found at path:', oldImagePath);
      }
    }

    return res.status(200).json({
      status: true,
      message: 'Product deleted successfully !!'
    });
  }
  catch (err) {
    console.log('Delete Product Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};
