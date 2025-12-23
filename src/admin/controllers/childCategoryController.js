const Category = require('../../models/category')
const SubCategory = require('../../models/subcategory')
const childCategory = require('../../models/childcategory')

exports.add = async (req, res) => {
  try {
    const { name, categoryId, subCategoryId } = req.body;

    if (!name || !categoryId) {
      return res.status(400).json({
        status: false,
        message: 'SubCategory name and categoryId are required !!'
      });
    }

    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      return res.status(404).json({
        status: false,
        message: 'Category not found !!'
      });
    }

    const SubcategoryExists = await SubCategory.findById(subCategoryId);
    if (!SubcategoryExists) {
      return res.status(404).json({
        status: false,
        message: 'subCategory not found !!'
      });
    }

    const ChildCategory = await childCategory.create({ name, categoryId, subCategoryId });

    return res.status(201).json({
      status: true,
      message: 'ChildCategory added successfully !!'
    });

  } catch (err) {
    console.log('Create SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};


exports.list = async (req, res) => {
  try {
    const childCategories = await childCategory.find()
      .populate([
        { path: 'categoryId', select: 'name' },
        { path: 'subCategoryId', select: 'name' }
      ])
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: 'ChildCategory fetched successfully !!',
      data: childCategories
    });

  } catch (err) {
    console.log('List SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};


exports.getchildCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const ChildCategory = await childCategory.findById(id).populate([
      { path: 'categoryId', select: 'name' },
      { path: 'subCategoryId', select: 'name' }
    ]);;

    if (!ChildCategory) {
      return res.status(404).json({
        status: false,
        message: 'childCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'ChildCategory fetched successfully !!',
      data: ChildCategory
    });

  } catch (err) {
    console.log('SubCategory Detail Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.updatechildCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedchildCategory = await childCategory.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedchildCategory) {
      return res.status(404).json({
        status: false,
        message: 'childCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'childCategory updated successfully !!'
    });

  } catch (err) {
    console.log('Update SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.deletechildCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedchildCategory = await childCategory.findByIdAndDelete(id);

    if (!deletedchildCategory) {
      return res.status(404).json({
        status: false,
        message: 'childCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'childCategory deleted successfully !!'
    });

  } catch (err) {
    console.log('Delete SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};