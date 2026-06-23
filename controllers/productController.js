const db = require("../config/db");

exports.home = (req, res) => {
   const query = `
      SELECT p.id,p.name,p.price,s.quantity
      FROM products p
      JOIN stocks s ON p.id=s.product_id
   `;

   db.query(query, (err, result) => {
      if (err) throw err;

      res.render("index", {
         products: result,
         success: req.query.success || null
      });
   });
};