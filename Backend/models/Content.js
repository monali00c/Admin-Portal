const mongoose = require('mongoose');
const {Schema} = mongoose;

const contentSchema = new Schema(
{
headline : {
    type: String,
    required: [true, 'Headline required'],
    trim: true,
    maxlength: [150, 'Write your content within 150 characters']
},
content : {
        type: String,
        required: [true, "Content required"],
        trim: true
    },
subjectTag : {
    type: String,
    required: [true, "Subject tag required"],
    trim: true,
    enum: ['Mathematics', 'Physics', 'Biology', 'Computers', 'Chemistry', 'History', 'Geography', 'English'],
},
topic: {
      type: String,
      required: [true, 'Topic is required'],
      trim: true,
    },
    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
    },
    curriculum: {
      type: String,
      required: [true, 'Curriculum is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [1, 'Age must be at least 1'],
      max: [80, 'Age cannot exceed 80'],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['pending_image', 'pending_text', 'final_approval_pending', 'approved', 'rejected'],
      default: 'pending_text',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: null,
    },
    flaggedForReview: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Content', contentSchema);