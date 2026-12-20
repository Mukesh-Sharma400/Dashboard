/* Passes the errors of an async handler on to the error handler */
export const handler = (fn) => async (req, res, next) => {
  try {
    await fn(req, res);
  } catch (err) {
    next(err);
  }
};

// The unused fourth parameter is how Express recognises an error handler.
export const errorHandler = (err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(404).json({ message: "Not found" });
  }
  console.error(err);
  res.status(500).json({ message: "Something went wrong. Please try again." });
};
