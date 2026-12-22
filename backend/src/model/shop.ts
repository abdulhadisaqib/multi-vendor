import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";

const shopSchema = new mongoose.Schema({
  shopName: {
    type: String,
    required: [true, "Please enter your shop name!"],
  },
  email: {
    type: String,
    required: [true, "Please enter your shop email!"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Please enter your password"],
    minLength: [4, "Password should be greater than 4 characters"],
    select: false,
  },
  description: {
    type: String,
  },
  phoneNumber: {
    type: Number,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  zipCode: {
    type: String,
    required: true,
  },
  withdrawMethod: {
    type: Object,
  },
  availableBalance: {
    type: Number,
    default: 0,
  },
  transactions: [
    {
      amount: {
        type: Number,
        required: true,
      },
      status: {
        type: String,
        default: "Processing",
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
      updatedAt: {
        type: Date,
      },
    },
  ],
  role: {
    type: String,
    default: "seller",
  },
  avatar: {
    type: String,
  },
  //   avatar: {
  //     public_id: {
  //       type: String,
  //       required: true,
  //     },
  //     url: {
  //       type: String,
  //       required: true,
  //     },
  //   },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  resetPasswordToken: String,
  resetPasswordTime: Date,
});

interface ShopMethods {
  getJwtToken(): string;
  comparePassword(enteredPassword: string): Promise<boolean>;
}

type ShopData = mongoose.InferSchemaType<typeof shopSchema>;
type ShopModel = mongoose.Model<ShopData, {}, ShopMethods>;
export type ShopDocument = mongoose.HydratedDocument<ShopData, ShopMethods>;

//  Hash password
shopSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 10);
});

// jwt token
shopSchema.methods.getJwtToken = function () {
  const secret = process.env.JWT_SECRET_KEY;
  const expiresIn = process.env.JWT_EXPIRES;
  if (!secret || !expiresIn) {
    throw new Error("JWT_SECRET_KEY and JWT_EXPIRES must be set");
  }
  return jwt.sign({ id: this._id }, secret, {
    expiresIn: expiresIn as SignOptions["expiresIn"],
  });
};

// compare password
shopSchema.methods.comparePassword = async function (enteredPassword: string) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model<ShopData, ShopModel>("Shop", shopSchema);
