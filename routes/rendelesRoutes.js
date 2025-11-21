import express from 'express';
import * as rendelesModel from '../modul/rendelesModel.js';
const rendelesRoutes = express.Router();

rendelesRoutes.get('/', async (req, res) => {
    try {
        console.log('GET /rendeles called');
        const rendeles = await rendelesModel.getAllRendelesek();
        console.log('Rendeles fetched:', );
        res.status(201).send(rendeles);
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
rendelesRoutes.get('/:razon', async (req, res) => {
    try {
        const rendeles = await rendelesModel.getRendelesByRazon(req.params.razon);
        if (rendeles) {
            res.status(201).send(rendeles);
        } else {
            res.status(404).send({ error: 'Rendeles not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
rendelesRoutes.post('/', async (req, res) => {
    try {
        const newRendelesId = await rendelesModel.addRendeles(req.body);
        res.status(201).send({ message: 'Rendeles created', id: newRendelesId });
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
rendelesRoutes.delete('/:razon', async (req, res) => {
    try {
        const affectedRows = await rendelesModel.deleteRendeles(req.params.razon);
        if (affectedRows > 0) {
            res.status(201).send({ message: 'Rendeles deleted' });
        } else {
            res.status(404).send({ error: 'Rendeles not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
export default rendelesRoutes;