import { Router } from "express";

const router = Router();


router.get('/productos', (req, res) => {
    res.json('Recibido GET');
});


router.post('/servicios', (req, res) => {
    res.json('Recibido POST');

});

router.patch('/productos', (req, res) => {
    res.json('Recibido PATCH');

});

router.put('/productos', (req, res) => {
    res.json('Recibido PUT');

});

router.delete('/productos', (req, res) => {
    res.json('Recibido DELETE');

});

export default router;
