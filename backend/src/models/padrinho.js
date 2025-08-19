import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const padSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    cpf: {
        type: String,
        required: true,
        unique: true,
      },
    phone: {
        type: String,
        required: true,
        minlength: 11,
      },
  
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    cep: {
      type: String,
      default: "",
    },
    
  },
  { timestamps: true }
);

padSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

padSchema.methods.matchPassword = async function (enteredPassword) {
  const isPasswordCorrect = await bcrypt.compare(enteredPassword, this.password);
  return isPasswordCorrect;
};

const pad = mongoose.model("Padrinho", padSchema);

export default pad;