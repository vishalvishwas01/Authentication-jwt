const { ensureAuthenticated } = require('../Middleware/Auth');

const Router = require('express').Router();

Router.get('/', ensureAuthenticated, (req, res) => {
    res.status(200).json([
        {
            name: "Product 1",
            price: 100
        },
        {
            name: "Product 2",
            price: 200
        }
    ]);
});

module.exports = Router;