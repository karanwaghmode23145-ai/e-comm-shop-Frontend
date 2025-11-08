// server/models/user.model.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// 🔸 1️⃣ User Schema define karte hain
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Name compulsory hai
      trim: true, // Extra spaces remove kar dega
    },
    email: {
      type: String,
      required: true,
      unique: true, // Same email do users ke liye nahi chalega
      lowercase: true, // Auto convert to lowercase
      trim: true,
    },
    password: {
      type: String,
      required: true, // Password compulsory hai
    },
    avatar: {
      type: String, // Profile photo (Cloudinary URL ya image path)
      default: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    },
    role: {
      type: String,
      enum: ["user", "admin"], // Sirf 2 type of roles allowed
      default: "user", // Default user
    },
    createdAt: {
      type: Date,
      default: Date.now, // Auto add current date when user created
    },
  },
  { timestamps: true } // Mongoose automatically createdAt, updatedAt fields add karega
);

// 🔸 2️⃣ Password ko hash (encrypt) karne ke liye pre-save middleware
userSchema.pre("save", async function (next) {
  // agar password modify nahi hua (ya update ho raha hai bina password change ke) to skip
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10); // random string generate karta hai
    this.password = await bcrypt.hash(this.password, salt); // password ko hash karta hai
    next();
  } catch (error) {
    next(error);
  }
});

// 🔸 3️⃣ Method to compare password during login
userSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

// 🔸 4️⃣ Mongoose model create aur export karte hain
const User = mongoose.model("User", userSchema);
export default User;
