import express from 'express';
import * as vevoModel from '../modul/vevoModel.js';
const vevoRoutes = express.Router();

vevoRoutes.get('/', async (req, res) => {
    try {
        const vevos = await vevoModel.getAllVevo();
        res.status(201).send(vevos);
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
vevoRoutes.get('/:vazon', async (req, res) => {
    try {
        const vevo = await vevoModel.getVevoByVazon(req.params.vazon);
        if (vevo) {
            res.status(201).send(vevos);
        } else {
            res.status(404).send({ error: 'Vevo not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
vevoRoutes.post('/', async (req, res) => {
    try {
        const newVevoId = await vevoModel.addVevo(req.body);
        res.status(201).send({ message: 'Vevo created', id: newVevoId });
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
vevoRoutes.put('/:vazon', async (req, res) => {
    try {
        const affectedRows = await vevoModel.updateVevo(req.params.vazon, req.body);
        if (affectedRows > 0) {
            res.status(201).send(vevos);
        } else {
            res.status(404).send({ error: 'Vevo not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
vevoRoutes.delete('/:vazon', async (req, res) => {
    try {
        const affectedRows = await vevoModel.deleteVevo(req.params.vazon);
        if (affectedRows > 0) {
            res.status(201).send(vevos);
        } else {
            res.status(404).send({ error: 'Vevo not found' });
        }
    } catch (error) {
        res.status(501).send({ error: 'Internal Server Error' });
    }
});
export default vevoRoutes;