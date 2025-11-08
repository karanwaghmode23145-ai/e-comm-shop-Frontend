import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    category: { type: String },
    sizes: [String],
    colors: [String],
    image: { type: String, required: true }, // Cloudinary image URL

    // ✅ NEW FIELD: array of reviews
    reviews: [reviewSchema],

    // ✅ OPTIONAL: average rating (auto-calculated)
    averageRating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 🧠 Automatically calculate average rating when reviews change
productSchema.pre("save", function (next) {
  if (this.reviews.length > 0) {
    const total = this.reviews.reduce((sum, r) => sum + r.rating, 0);
    this.averageRating = total / this.reviews.length;
  } else {
    this.averageRating = 0;
  }
  next();
});

export default mongoose.model("Product", productSchema);
