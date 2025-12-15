// Import constants from own file 'app-config.js'
import { con } from "./../config/app-config.js";

// Model class
export class ProductModel {
  // Constructor of the class
  constructor() {
    this.con = con;
    this.pageSize = 3;
  }

  // Get all products in the db first version
  // get() {
  //   return new Promise((resolve, reject) => {
  //     this.con.query("SELECT * FROM products", (error, result) => {
  //       if (error) {
  //         reject(new Error("Database error"));
  //       }
  //       if (result.length == 0) {
  //         reject(new Error("No results found in the database"));
  //       } else {
  //         resolve(result);
  //       }
  //     });
  //   });
  // }

  get() {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM products", (error, result) => {
        if (error) return reject(new Error("Database error: " + error.message));
        resolve(result || []); // always return array
      });
    });
  }

  // Get products count first version
  // getNumProducts() {
  //   return new Promise((resolve, reject) => {
  //     this.con.query(
  //       "SELECT COUNT(*) AS numProducts FROM products",
  //       (error, result) => {
  //         if (error) {
  //           reject(new Error("Database error"));
  //         }
  //         if (result.length == 0) {
  //           reject(new Error("No results found in the database"));
  //         } else {
  //           resolve(result);
  //         }
  //       }
  //     );
  //   });
  // }

  getNumProducts() {
    return new Promise((resolve, reject) => {
      this.con.query(
        "SELECT COUNT(*) AS numProducts FROM products",
        (error, result) => {
          if (error)
            return reject(new Error("Database error: " + error.message));
          resolve(result && result[0] ? result[0] : { numProducts: 0 });
        }
      );
    });
  }

  // Get all products in the db with pagination fist version
  // getPage(page) {
  //   return new Promise((resolve, reject) => {
  //     let offset = (page - 1) * this.pageSize;
  //     let limit = this.pageSize;
  //     this.con.query(
  //       "SELECT * FROM products LIMIT ?, ?",
  //       [offset, limit],
  //       (error, result) => {
  //         if (error) {
  //           reject(new Error("Database error"));
  //         }
  //         if (result.length == 0) {
  //           reject(new Error("No results found in the database"));
  //         } else {
  //           resolve(result);
  //         }
  //       }
  //     );
  //   });
  // }

  getPage(page) {
    return new Promise((resolve, reject) => {
      let offset = (page - 1) * this.pageSize;
      this.con.query(
        "SELECT * FROM products LIMIT ?, ?",
        [offset, this.pageSize],
        (error, result) => {
          if (error)
            return reject(new Error("Database error: " + error.message));
          resolve(result || []); // always return array
        }
      );
    });
  }

  // Get a product by its id first version
  // getById(id) {
  //   return new Promise((resolve, reject) => {
  //     this.con.query(
  //       "SELECT * FROM products WHERE id = ?",
  //       [id],
  //       (error, result) => {
  //         if (error) {
  //           reject(new Error("Database error"));
  //         }
  //         if (result.length == 0) {
  //           reject(new Error("No results found in the database"));
  //         } else {
  //           resolve(result);
  //         }
  //       }
  //     );
  //   });
  // }

  getById(id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "SELECT * FROM products WHERE id = ?",
        [id],
        (error, result) => {
          if (error)
            return reject(new Error("Database error: " + error.message));
          resolve(result && result[0] ? result[0] : null); // return single object or null
        }
      );
    });
  }

  // Get the products in the cart for a given user
  getUserCart(id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "SELECT * FROM carts WHERE customer_id = ?",
        [id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve(result);
        }
      );
    });
  }

  // Get an item from the cart
  getCartItem(customer_id, product_id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "SELECT * FROM carts WHERE customer_id = ? AND product_id = ?",
        [customer_id, product_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve(result);
        }
      );
    });
  }

  // Create new item in the cart
  createInCart(customer_id, product_id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "INSERT INTO carts (customer_id, product_id) VALUES (?, ?)",
        [customer_id, product_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve("Product added to customer cart");
        }
      );
    });
  }

  // Delete an item from the cart
  deleteInCart(customer_id, product_id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "DELETE FROM carts WHERE customer_id = ? AND product_id = ?",
        [customer_id, product_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve("Product removed from customer cart");
        }
      );
    });
  }

  // Delete all items in a user's cart
  deleteUserCart(customer_id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "DELETE FROM carts WHERE customer_id = ?",
        [customer_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve("All items removed from the cart");
        }
      );
    });
  }

  // Update quantity in an item from the cart
  updateInCart(customer_id, product_id, quantity) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "UPDATE carts SET quantity = ? WHERE customer_id = ? AND product_id = ?",
        [quantity, customer_id, product_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve("Product updated in customer cart");
        }
      );
    });
  }

  // Update available stock of a product first version
  // async updateStock(product_id, quantity) {
  //   let products = await this.getById(product_id);
  //   let newStock = products[0].stock + quantity;

  //   if (newStock < 0) {
  //     let error = new Error("Maximum stock reached");
  //     return Promise.reject(error);
  //   }

  //   return new Promise((resolve, reject) => {
  //     this.con.query(
  //       "UPDATE products SET stock = ? WHERE id = ?",
  //       [newStock, product_id],
  //       (error, result) => {
  //         if (error) {
  //           reject(new Error("Database error"));
  //         }
  //         resolve("Stock updated in product");
  //       }
  //     );
  //   });
  // }

  //second version
  async updateStock(product_id, quantity) {
    let product = await this.getById(product_id); // single object
    if (!product) return Promise.reject(new Error("Product not found"));

    let newStock = product.stock + quantity; // use product directly
    if (newStock < 0) return Promise.reject(new Error("Maximum stock reached"));

    return new Promise((resolve, reject) => {
      this.con.query(
        "UPDATE products SET stock = ? WHERE id = ?",
        [newStock, product_id],
        (error, result) => {
          if (error)
            return reject(new Error("Database error: " + error.message));
          resolve("Stock updated in product");
        }
      );
    });
  }

  // Create new order
  createOrder(customer_id, total_order) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "INSERT INTO orders (customer_id, total) VALUES (?, ?)",
        [customer_id, total_order],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve(result.insertId);
        }
      );
    });
  }

  // Create new order item
  createOrderItem(order_id, product_id, product_price, quantity) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "INSERT INTO orders_products (order_id, product_id, product_price, quantity) VALUES (?, ?, ?, ?)",
        [order_id, product_id, product_price, quantity],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve("Order item created successfully");
        }
      );
    });
  }

  // Get all order items
  getOrderItems() {
    return new Promise((resolve, reject) => {
      this.con.query("SELECT * FROM orders_products", (error, result) => {
        if (error) {
          reject(new Error("Database error"));
        }
        resolve(result);
      });
    });
  }

  // Get last order of a user
  getLastOrderUser(customer_id) {
    return new Promise((resolve, reject) => {
      this.con.query(
        "SELECT * FROM orders WHERE order_date IN (SELECT MAX(order_date) FROM orders WHERE customer_id = ?)",
        [customer_id],
        (error, result) => {
          if (error) {
            reject(new Error("Database error"));
          }
          resolve(result);
        }
      );
    });
  }
}
