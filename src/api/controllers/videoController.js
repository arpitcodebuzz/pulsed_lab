const video = require('../../models/video')

exports.videolist = async (req, res) => {
  try {
    const videos = await video.find()
      .populate('videocategoryId', 'name')
      .sort({ createdAt: -1 })

    if (!videos) {
      return res.status(201).json({
        status: true,
        message: 'videos not found !!'
      })
    }

    return res.status(200).json({
      status: true,
      message: 'videos fetched successfully !!',
      data: videos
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