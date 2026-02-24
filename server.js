const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

// Crear conexión
const connection = mysql.createConnection({
    host: '157.180.40.190',
    user: 'root',
    password: 'scORHWprCvp26Gz1zwPQgSsokHyPC2',
    database: 'db_andrescortes_ejercicio'
});

// Conectar
connection.connect((err) => {
    if (err) {
        console.error('Error de conexión:', err);
        return;
    }
    console.log('Conectado a la base de datos');
});

//  EJERCICIO UNO //

/*
app.get('/level1/ejercicio-1', (req, res) => {

    const sql = 'SELECT users.name, users.email, orders.order_number FROM users INNER JOIN orders ON users.id = orders.user_id WHERE users.id = 3;';

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
}); 
*/


//  EJERCICIO DOS //

/*
app.get('/level1/ejercicio-2', (req, res) => {

    const sql = `SELECT o.id AS codigo_pedido, o.created_at AS fecha FROM orders o INNER JOIN users u ON o.user_id = u.id WHERE u.email = 'ponce.luisa@santos.org';`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

//  EJERCICIO TRES //

/*
app.get('/level1/ejercicio-3', (req, res) => {

    const sql = `SELECT products.name AS product_name, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

//  EJERCICIO CUATRO //

/*
app.get('/level1/ejercicio-4', (req, res) => {

    const sql = `SELECT products.name AS product_name, categories.name AS category_name FROM products INNER JOIN categories ON products.category_id = categories.id;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO CINCO //

/*
app.get('/level1/ejercicio-5', (req, res) => {

    const sql = `SELECT users.name,SUM(orders.total) AS total_gastado FROM users INNER JOIN orders ON users.id = orders.user_id WHERE users.id = 3 GROUP BY users.name;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

//EJERCICIO SEIS //

/*
app.get('/level1/ejercicio-6', (req, res) => {

    const sql = `SELECT status, COUNT(*) AS total_pedidos FROM orders GROUP BY status;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO SIETE //

/*
app.get('/level1/ejercicio-7', (req, res) => {

    const sql = `SELECT products.name, products.sale_price FROM products INNER JOIN categories ON products.category_id = categories.id WHERE categories.name = 'ropa y moda' ORDER BY products.sale_price DESC;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO OCHO //

/*
app.get('/level1/ejercicio-8', (req, res) => {

    const sql = `SELECT order_product.product_id, order_product.quantity FROM order_product INNER JOIN orders ON order_product.order_id = orders.id WHERE orders.order_number = 'ORD-2026-S2EOKP';`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO NUEVE //

/*
app.get('/level1/ejercicio-9', (req, res) => {

    const sql = `SELECT DISTINCT users.name, users.last_name, users.email FROM users INNER JOIN orders ON users.id = orders.user_id WHERE users.city = 'Villa Navarro';`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO DIEZ //
/*
app.get('/level1/ejercicio-10', (req, res) => {

    const sql = `SELECT users.name, AVG(orders.total) AS promedio_pedidos FROM users INNER JOIN orders ON users.id = orders.user_id GROUP BY users.name;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO PARTE 2 - 11 //

/*
app.get('/level-2/ejercicio-11', (req, res) => {

    const sql = `SELECT orders.order_number, orders.order_date, products.name AS producto,products.sale_price AS precio_venta FROM ordersINNER JOIN order_product ON orders.id = order_product.order_id INNER JOIN products ON order_product.product_id = products.id ORDER BY orders.order_number, products.name;`;

    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO PARTE 2 - 12 //

/*
app.get('/level-2/ejercicio-11', (req, res) => {

    const sql = `SELECT c.name AS categoria, SUM(p.sale_price * op.quantity) AS ingreso_total FROM categories c INNER JOIN products p ON c.id = p.category_id INNER JOIN order_product op ON p.id = op.product_id GROUP BY c.name ORDER BY ingreso_total DESC;`
    
    connection.query(sql, (err, results) => {

        if (err) {
            console.error('Error en la consulta:', err);
            return res.status(500).json({ error: 'Error en la consulta' });
        }

        res.json(results);
    });
});
*/

// EJERCICIO PARTE 2 - 12 //


app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});


