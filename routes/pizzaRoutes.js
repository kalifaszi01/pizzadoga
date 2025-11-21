import express from 'express';
import * as pizzaModel from '../modul/pizzaModel.js';
const pizzaRoutes = express.Router();

pizzaRoutes.get('/', async (req, res) => {
    try {
        const pizzas = await pizzaModel.getAllPizzas();
        res.status(201).send(pizzas);
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
pizzaRoutes.get('/:pazon', async (req, res) => {
    try {
        const pizza = await pizzaModel.getPizzaByPazon(req.params.pazon);
        if (pizza) {
            res.status(201).send(pizzas);
        } else {
            res.status(404).send({ error: 'Pizza not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
pizzaRoutes.post('/', async (req, res) => {
    try {
        const newPizzaId = await pizzaModel.addPizza(req.body);
        res.status(201).send({ message: 'Pizza created', id: newPizzaId });
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
pizzaRoutes.put('/:pazon', async (req, res) => {
    try {
        const affectedRows = await pizzaModel.updatePizza(req.params.pazon, req.body);
        if (affectedRows > 0) {
            res.status(201).send(pizzas);
        } else {
            res.status(404).send({ error: 'Pizza not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
pizzaRoutes.delete('/:pazon', async (req, res) => {
    try {
        const affectedRows = await pizzaModel.deletePizza(req.params.pazon);
        if (affectedRows > 0) {
            res.status(201).send(pizzas);
        } else {
            res.status(404).send({ error: 'Pizza not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
export default pizzaRoutes;