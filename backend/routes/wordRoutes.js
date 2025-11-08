import express from 'express';
import WordController from '../controllers/wordController.js';

const router = express.Router();

// Rutas CRUD
router.get('/words', WordController.getAllWords);
router.get('/words/search/:term', WordController.searchWords);
router.get('/words/:id', WordController.getWordById);
router.post('/words', WordController.createWord);
router.put('/words/:id', WordController.updateWord);
router.delete('/words/:id', WordController.deleteWord);

export default router;
