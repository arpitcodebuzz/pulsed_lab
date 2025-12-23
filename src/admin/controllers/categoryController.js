const Category = require('../../models/category')


exports.add = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        status: false,
        message: 'Category name is required !!'
      });
    }

    const existingCategory = await Category.findOne({ name });

    if (existingCategory) {
      return res.status(409).json({
        status: false,
        message: 'Category already exists !!'
      });
    }

    const category = await Category.create({ name });

    return res.status(201).json({
      status: true,
      message: 'Category added successfully !!',
    });

  }
  catch (err) {
    console.log(err)
    return {
      status: false,
      message: 'something went wrong !!'
    }
  }
}

exports.list = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 })

    if (!categories) {
      return res.status(201).json({
        status: true,
        message: 'Categorys not found !!'
      })
    }

    return res.status(200).json({
      status: true,
      message:'Category fetched successfully !!',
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

exports.getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findById(id);

    if (!category) {
      return res.status(404).json({
        status: false,
        message: 'Category not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message:'Category fetched successfully !!',
      data: category
    });

  } catch (err) {
    console.log('Category Detail Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({
        status: false,
        message: 'Category not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'Category updated successfully !!',
    });

  } catch (err) {
    console.log('Update Category Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({
        status: false,
        message: 'Category not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'Category deleted successfully !!'
    });

  } catch (err) {
    console.log('Delete Category Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};