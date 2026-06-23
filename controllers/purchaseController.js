const db = require("../config/db");

exports.purchase = (req, res) => {

   const productId = req.body.product_id;
   const qty = parseInt(req.body.quantity);

   db.query(
      "SELECT * FROM products WHERE id=?",
      [productId],
      (err, productResult) => {

         const product = productResult[0];

         db.query(
            "SELECT * FROM stocks WHERE product_id=?",
            [productId],
            (err, stockResult) => {

               const stock = stockResult[0];

               if (stock.quantity < qty) {
                  return res.send("Stock Tidak Cukup");
               }

               const total =
                  product.price * qty;

               db.query(
                  `INSERT INTO purchases
                        (product_id,quantity,total_price)
                        VALUES(?,?,?)`,
                  [productId, qty, total]
               );

               db.query(
                  `UPDATE stocks
                        SET quantity = quantity - ?
                        WHERE product_id=?`,
                  [qty, productId]
               );

               res.redirect("/?success=1");
            }
         );
      }
   );
};

exports.history = (req, res) => {

   const query = `
        SELECT purchases.*,
        products.name
        FROM purchases
        JOIN products
        ON purchases.product_id = products.id
    `;

   db.query(query, (err, result) => {
      res.render("purchase", {
         purchases: result
      });
   });

};

exports.cancel = (req, res) => {

   const id = req.params.id;

   db.query(
      "SELECT * FROM purchases WHERE id=?",
      [id],
      (err, result) => {

         const purchase = result[0];

         if (purchase.status === "CANCEL") {
            return res.redirect("/purchase");
         }

         db.query(
            `UPDATE purchases
                SET status='CANCEL'
                WHERE id=?`,
            [id]
         );

         db.query(
            `UPDATE stocks
                SET quantity = quantity + ?
                WHERE product_id=?`,
            [
               purchase.quantity,
               purchase.product_id
            ]
         );

         res.redirect("/purchase");
      }
   );
};