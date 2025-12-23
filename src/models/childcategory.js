const mongoose = require('mongoose')

const childCategorySchema = new mongoose.Schema(
  {
    name:{
      type:String,
      required:true
    },
    categoryId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:'category',
      required:true
    },
    subCategoryId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:'SubCategory',
      required:true
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('childCategory',childCategorySchema)