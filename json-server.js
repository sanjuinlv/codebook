const jsonServer = require('json-server');
const auth = require('json-server-auth');

const app = jsonServer.create();
const router = jsonServer.router('data/db.json');
const middlewares = jsonServer.defaults();
//custom routes rules
const rules = auth.rewriter({
  "/users*": "/600/",
  "/orders*": "/660/",
  "/products*": "/444/",
  "/featured_products*": "/444/"
});
app.db = router.db;

app.use(middlewares);
app.use(rules);
app.use(auth);
app.use(router);

app.listen(8000, () => {
  console.log('JSON Server is running with auth on port 8000');
});
