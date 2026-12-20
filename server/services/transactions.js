import User from "../models/User.js";

/* Pipeline stages that turn transactions into the rows shown in tables */
export const rowStages = [
  {
    $lookup: {
      from: User.collection.name,
      let: {
        id: {
          $convert: {
            input: "$userId",
            to: "objectId",
            onError: null,
            onNull: null,
          },
        },
      },
      pipeline: [
        { $match: { $expr: { $eq: ["$_id", "$$id"] } } },
        { $project: { name: 1, email: 1 } },
      ],
      as: "customer",
    },
  },
  {
    $project: {
      createdAt: 1,
      customer: { $ifNull: [{ $first: "$customer.name" }, "Unknown"] },
      email: { $ifNull: [{ $first: "$customer.email" }, ""] },
      productCount: { $size: { $ifNull: ["$products", []] } },
      // Older records hold the cost as text.
      cost: {
        $convert: { input: "$cost", to: "double", onError: 0, onNull: 0 },
      },
    },
  },
];

/* Matches text in any of the fields, with special characters taken literally */
export const matchText = (text, fields) => {
  const escaped = text.slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return {
    $or: fields.map((field) => ({
      [field]: { $regex: escaped, $options: "i" },
    })),
  };
};
