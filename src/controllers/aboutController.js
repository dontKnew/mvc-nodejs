export const getAboutPage = (req, res) => {
  res.render('about', { title: 'About Page', message: 'This is the About page.' });
};
