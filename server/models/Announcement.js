import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['general', 'round1', 'shortlist', 'finals'],
      default: 'general'
    },
    pinned: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
    authorId: { type: String, default: '' }
  },
  { timestamps: true }
);

const Announcement = mongoose.model('Announcement', announcementSchema);
export default Announcement;
