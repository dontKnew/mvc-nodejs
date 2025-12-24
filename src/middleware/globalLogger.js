export const logger = (req, res, next) => {
  console.log("This is Global Middleware Logger");
  next();
};
