const videoCategory = require('../../models/videoCategory')


exports.add = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        status: false,
        message: 'VideoCategory name is required !!'
      });
    }

    const existingCategory = await videoCategory.findOne({ name });

    if (existingCategory) {
      return res.status(409).json({
        status: false,
        message: 'VideoCategory already exists !!'
      });
    }

    const category = await videoCategory.create({ name });

    return res.status(201).json({
      status: true,
      message: 'VideoCategory added successfully !!',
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
    const categories = await videoCategory.find().sort({ createdAt: -1 })

    if (!categories) {
      return res.status(201).json({
        status: true,
        message: 'VideoCategory not found !!'
      })
    }

    return res.status(200).json({
      status: true,
      message: 'VideoCategory fetched successfully !!',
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

    const category = await videoCategory.findById(id);

    if (!category) {
      return res.status(404).json({
        status: false,
        message: 'VideoCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'VideoCategory fetched successfully !!',
      data: category
    });

  } catch (err) {
    console.log('VideoCategory Detail Error:', err);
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

    const updatedCategory = await videoCategory.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({
        status: false,
        message: 'VideoCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'VideoCategory updated successfully !!',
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

    const deletedCategory = await videoCategory.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({
        status: false,
        message: 'VideoCategory not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'VideoCategory deleted successfully !!'
    });

  } catch (err) {
    console.log('Delete VideoCategory Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};