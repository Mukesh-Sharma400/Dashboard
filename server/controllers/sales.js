import { handler } from "../middleware/handler.js";
import { findSales } from "../services/sales.js";

export const getSales = handler(async (req, res) => {
  const sales = await findSales();
  if (!sales) return res.status(404).json({ message: "No sales data yet." });
  res.json(sales);
});
