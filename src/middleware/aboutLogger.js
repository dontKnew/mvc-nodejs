export const logger = (req, res, next) => {
  console.log("This is About Page Middleware Logger");
  next();
};
