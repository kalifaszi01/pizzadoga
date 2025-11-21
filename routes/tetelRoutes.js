import express from 'express';
import * as tetelModel from '../modul/tetelModel.js';
const tetelRoutes = express.Router();

tetelRoutes.get('/:razon', async (req, res) => {
    try {
        const tetels = await tetelModel.getAllTetel();
        res.status(201).send(tetels);
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
tetelRoutes.post('/', async (req, res) => {
    try {
        const newTetelId = await tetelModel.addTetel(req.body);
        res.status(201).send({ message: 'Tetel created', id: newTetelId });
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
tetelRoutes.put('/:razon/:pazon', async (req, res) => {
    try {
        const affectedRows = await tetelModel.updateTetel(req.params.tazon, req.body);
        if (affectedRows > 0) {
            res.status(201).send(tetels);
        } else {
            res.status(404).send({ error: 'Tetel not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
tetelRoutes.delete('/:razon/:pazon', async (req, res) => {
    try {
        const affectedRows = await tetelModel.deleteTetel(req.params.razon, req.params.pazon);
        if (affectedRows > 0) {
            res.status(201).send(tetels);
        } else {
            res.status(404).send({ error: 'Tetel not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
export default tetelRoutes;