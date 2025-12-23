const video = require('../../models/video')
const VideoCategory = require('../../models/videoCategory')

exports.add = async (req, res) => {
  try {
    const { title, url, videocategoryId } = req.body;

    if (!title || !videocategoryId || !url) {
      return res.status(400).json({
        status: false,
        message: 'All Fields are required !!'
      });
    }

    const urlRegex = /^(https?:\/\/[^\s/$.?#].[^\s]*)$/i;
    if (!urlRegex.test(url)) {
      return res.status(400).json({
        status: false,
        message: 'Invalid url !!'
      });
    }

    const VideocategoryExists = await VideoCategory.findById(videocategoryId);
    if (!VideocategoryExists) {
      return res.status(404).json({
        status: false,
        message: 'VideoCategory not found !!'
      });
    }

    const videos = await video.create({ videocategoryId, url, title });

    return res.status(201).json({
      status: true,
      message: 'video added successfully !!'
    });

  } catch (err) {
    console.log('Create video Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};


exports.list = async (req, res) => {
  try {
    const videos = await video.find()
      .populate('videocategoryId', 'name')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      message: 'Videos fetched successfully !!',
      data: videos
    });

  } catch (err) {
    console.log('List video Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};


exports.getVideoById = async (req, res) => {
  try {
    const { id } = req.params;

    const videos = await video.findById(id).populate('videocategoryId', 'name');

    if (!video) {
      return res.status(404).json({
        status: false,
        message: 'video not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'video fetched successfully !!',
      data: videos
    });

  } catch (err) {
    console.log('video Detail Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, url } = req.body;


    const urlRegex = /^(https?:\/\/[^\s/$.?#].[^\s]*)$/i;
    if (!urlRegex.test(url)) {
      return res.status(400).json({
        status: false,
        message: 'Invalid URL format !!'
      });
    }

    const videos = await video.findByIdAndUpdate(
      id,
      { title, url },
      { new: true }
    );

    if (!videos) {
      return res.status(404).json({
        status: false,
        message: 'video not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'video updated successfully !!',
    });

  }
  catch (err) {
    console.log('Update video Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;

    const videos = await video.findByIdAndDelete(id);

    if (!videos) {
      return res.status(404).json({
        status: false,
        message: 'video not found !!'
      });
    }

    return res.status(200).json({
      status: true,
      message: 'video deleted successfully !!'
    });

  } catch (err) {
    console.log('Delete video Error:', err);
    return res.status(500).json({
      status: false,
      message: 'Something went wrong !!'
    });
  }
};