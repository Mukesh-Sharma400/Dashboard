import Product from "../models/Product.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import { handler } from "../middleware/handler.js";
import { findSales } from "../services/sales.js";
import { matchText, rowStages } from "../services/transactions.js";

export const getDashboard = handler(async (req, res) => {
  const [sales, customerCount, transactions] = await Promise.all([
    findSales(),
    User.countDocuments({ role: "user" }),
    Transaction.aggregate([
      { $sort: { createdAt: -1, _id: -1 } },
      { $limit: 8 },
      ...rowStages,
    ]),
  ]);
  if (!sales) return res.status(404).json({ message: "No sales data yet." });

  const { year, totals, daily, monthly, categories } = sales;
  res.json({
    year,
    totals,
    customerCount,
    // The latest two of each, to show how sales changed.
    days: daily.slice(-2),
    months: monthly.slice(-2),
    monthly,
    categories,
    transactions,
  });
});

/* Finds customers and products for the search box */
export const search = handler(async (req, res) => {
  const text = typeof req.query.q === "string" ? req.query.q.trim() : "";
  if (!text) return res.json({ customers: [], products: [] });

  const [customers, products] = await Promise.all([
    User.find({ role: "user", ...matchText(text, ["name", "email"]) })
      .select("name email")
      .limit(5)
      .lean(),
    Product.find(matchText(text, ["name", "category"]))
      .select("name category")
      .limit(5)
      .lean(),
  ]);
  res.json({ customers, products });
});
