/* Fills an empty database with demo data. Run with: npm run seed */
import "dotenv/config";
import mongoose from "mongoose";
import AffiliateStat from "../models/AffiliateStat.js";
import OverallStat from "../models/OverallStat.js";
import Product from "../models/Product.js";
import ProductStat from "../models/ProductStat.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import {
  dataAffiliateStat,
  dataOverallStat,
  dataProduct,
  dataProductStat,
  dataTransaction,
  dataUser,
} from "./index.js";

await mongoose.connect(process.env.MONGO_URL);
if (await User.exists({})) {
  console.error("The database already has data, so nothing was added.");
  process.exitCode = 1;
} else {
  await User.insertMany(dataUser);
  await Product.insertMany(dataProduct);
  await ProductStat.insertMany(dataProductStat);
  await Transaction.insertMany(dataTransaction);
  await OverallStat.insertMany(dataOverallStat);
  await AffiliateStat.insertMany(dataAffiliateStat);
  console.log("Demo data added.");
}
await mongoose.disconnect();
