import AffiliateStat from "../models/AffiliateStat.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import { handler } from "../middleware/handler.js";
import { rowStages } from "../services/transactions.js";

export const getAdmins = handler(async (req, res) => {
  const admins = await User.find({ role: { $in: ["admin", "superadmin"] } })
    .select("name email phoneNumber country occupation role")
    .lean();
  res.json(admins);
});

/* Everyone who sells as an affiliate, by name */
export const getAffiliates = handler(async (req, res) => {
  const ids = await AffiliateStat.distinct("userId");
  const affiliates = await User.find({ _id: { $in: ids } })
    .select("name occupation")
    .sort("name")
    .lean();
  res.json(affiliates);
});

export const getPerformance = handler(async (req, res) => {
  // Some people have more than one record.
  const stats = await AffiliateStat.find({ userId: req.params.id }).lean();
  if (!stats.length) {
    return res.status(404).json({ message: "This person isn't an affiliate." });
  }
  const sales = await Transaction.aggregate([
    { $match: { _id: { $in: stats.flatMap((stat) => stat.affiliateSales) } } },
    { $sort: { createdAt: -1, _id: -1 } },
    ...rowStages,
  ]);
  res.json(sales);
});
