export const getHomePage = (req, res) => {

  res.render('home', { title: 'Home Page', message: 'Welcome to Node.js MVC!' });
  
};
