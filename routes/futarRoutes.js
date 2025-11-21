import express from 'express';
import * as futarModel from '../modul/futarModel.js';
const futarRoutes = express.Router();


futarRoutes.get('/', async (req, res) => {
    try {
        const futars = await futarModel.getAllFutars();
        res.status(201).send(futars);
        if (!rows) {
            res.status(404).send({ error: 'Futars not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});

futarRoutes.get('/:fazon', async (req, res) => {
    try {
        const futars = await futarModel.getFutarByFazon(req.params.fazon);
        if (futars) {
            res.status(201).send(futars);
        } else {
            res.status(404).send({ error: 'Futar not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});

futarRoutes.post('/', async (req, res) => {
    try {
        const newFutarId = await futarModel.addFutar(req.body);
        res.status(201).send({ message: 'Futar created', id: newFutarId });
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});

futarRoutes.put('/:fazon', async (req, res) => {
    try {
        const futars = await futarModel.updateFutar(req.params.fazon, req.body);
        if (futars > 0) {
            res.status(201).send(futars);
        } else {
            res.status(404).send({ error: 'Futar not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});

futarRoutes.delete('/:fazon', async (req, res) => {
    try {
        const futars = await futarModel.deleteFutar(req.params.fazon);
        if (futars > 0) {
            res.status(201).send(futars);
        } else {
            res.status(404).send({ error: 'Futar not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
export default futarRoutes;