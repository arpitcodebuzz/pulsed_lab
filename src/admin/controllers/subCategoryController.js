const Category = require('../../models/category')
const SubCategory = require('../../models/subcategory')

exports.add = async (req, res) => {
  try {
    const { name, categoryId } = req.body;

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

    const subCategory = await SubCategory.create({ name, categoryId });

    return res.status(201).json({
      status: true,
      message: 'SubCategory added successfully !!'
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
    const subCategories = await SubCategory.find()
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


exports.getSubCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const subCategory = await SubCategory.findById(id).populate('categoryId', 'name');

    if (!subCategory) {
      return res.status(404).json({
        status: false,
        message: 'SubCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'SybCategory fetched successfully !!',
      data: subCategory
    });

  } catch (err) {
    console.log('SubCategory Detail Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.updateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedSubCategory) {
      return res.status(404).json({
        status: false,
        message: 'SubCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'SubCategory updated successfully !!',
    });

  } catch (err) {
    console.log('Update SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSubCategory = await SubCategory.findByIdAndDelete(id);

    if (!deletedSubCategory) {
      return res.status(404).json({
        status: false,
        message: 'SubCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'SubCategory deleted successfully !!'
    });

  } catch (err) {
    console.log('Delete SubCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};