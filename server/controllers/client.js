import getCountryIso3 from "country-iso-2-to-3";
import Product from "../models/Product.js";
import ProductStat from "../models/ProductStat.js";
import Transaction from "../models/Transaction.js";
import User from "../models/User.js";
import { handler } from "../middleware/handler.js";
import { matchText, rowStages } from "../services/transactions.js";

const SORT_FIELDS = ["createdAt", "customer", "productCount", "cost"];
const MAX_PAGE_SIZE = 100;

export const getProducts = handler(async (req, res) => {
  const [products, stats] = await Promise.all([
    Product.find().lean(),
    ProductStat.find()
      .select("productId yearlySalesTotal yearlyTotalSoldUnits")
      .lean(),
  ]);
  const statsById = new Map(stats.map((stat) => [stat.productId, stat]));

  res.json(
    products.map((product) => {
      const stat = statsById.get(String(product._id));
      return {
        _id: product._id,
        name: product.name,
        description: product.description,
        category: product.category,
        price: product.price,
        rating: product.rating,
        supply: product.supply,
        yearlySales: stat?.yearlySalesTotal ?? 0,
        yearlyUnits: stat?.yearlyTotalSoldUnits ?? 0,
      };
    })
  );
});

export const getCustomers = handler(async (req, res) => {
  const [customers, orders] = await Promise.all([
    User.find({ role: "user" })
      .select("name email phoneNumber country occupation")
      .lean(),
    Transaction.aggregate([
      {
        $group: {
          _id: "$userId",
          orderCount: { $sum: 1 },
          totalSpent: {
            $sum: {
              $convert: { input: "$cost", to: "double", onError: 0, onNull: 0 },
            },
          },
        },
      },
    ]),
  ]);
  const ordersById = new Map(orders.map((order) => [order._id, order]));

  res.json(
    customers.map((customer) => {
      const order = ordersById.get(String(customer._id));
      return {
        ...customer,
        orderCount: order?.orderCount ?? 0,
        totalSpent: order?.totalSpent ?? 0,
      };
    })
  );
});

/* One page of transactions: ?page=0&pageSize=20&sort=cost&order=desc&search= */
export const getTransactions = handler(async (req, res) => {
  const { sort, order, search } = req.query;
  const page = Math.max(0, parseInt(req.query.page) || 0);
  const pageSize = Math.min(
    MAX_PAGE_SIZE,
    Math.max(1, parseInt(req.query.pageSize) || 20)
  );
  const field = SORT_FIELDS.includes(sort) ? sort : "createdAt";
  const text = typeof search === "string" ? search.trim() : "";

  const [result] = await Transaction.aggregate([
    ...rowStages,
    ...(text ? [{ $match: matchText(text, ["customer", "email"]) }] : []),
    {
      $facet: {
        transactions: [
          // The id keeps the order the same from page to page.
          { $sort: { [field]: order === "asc" ? 1 : -1, _id: 1 } },
          { $skip: page * pageSize },
          { $limit: pageSize },
        ],
        count: [{ $count: "total" }],
      },
    },
  ]).collation({ locale: "en" });

  res.json({
    transactions: result.transactions,
    total: result.count[0]?.total ?? 0,
  });
});

/* The number of customers per country */
export const getGeography = handler(async (req, res) => {
  const countries = await User.aggregate([
    { $match: { role: "user", country: { $ne: null } } },
    { $group: { _id: "$country", value: { $sum: 1 } } },
    { $sort: { value: -1, _id: 1 } },
  ]);
  res.json(
    countries.map(({ _id, value }) => ({
      id: getCountryIso3(_id) ?? _id,
      code: _id,
      value,
    }))
  );
});
