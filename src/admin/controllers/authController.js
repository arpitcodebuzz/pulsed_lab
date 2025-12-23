const jwt = require('jsonwebtoken')
const { randomBytes } = require('crypto')
const { type } = require('os')

const Category = require('../../models/category');
const SubCategory = require('../../models/subcategory');
const ChildCategory = require('../../models/childcategory');
const Product = require('../../models/products');
const video = require('../../models/video')

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email !== process.env.APPUSEREMAIL) {
      return res.status(401).json({
        status: false,
        message: 'Invalid Email !!'
      });
    }

    if (password !== process.env.APPUSERPASS) {
      return res.status(401).json({
        status: false,
        message: 'Invalid Password !!'
      });
    }

    const jti = randomBytes(32).toString('hex');
    const secret_Key = process.env.JWT_SECRET_KEY;

    const token = jwt.sign(
      {
        jti, email,
        type: 'admin'
      }, secret_Key, {
      expiresIn: '365d'
    });

    return res.status(200).json({
      status: true,
      message: 'Login done successfully !!',
      data: token
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const [categoryCount, subCategoryCount, childCategoryCount, productCount, videoCount] = await Promise.all([
      Category.countDocuments(),
      SubCategory.countDocuments(),
      ChildCategory.countDocuments(),
      Product.countDocuments(),
      video.countDocuments()
    ]);

    return res.status(200).json({
      status: true,
      message: 'Dashboard data fetched successfully !!',
      data: {
        categories: categoryCount,
        subCategories: subCategoryCount,
        childCategories: childCategoryCount,
        products: productCount,
        videos: videoCount
      }
    });
  }
  catch (err) {
    console.log('Dashboard API Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
}