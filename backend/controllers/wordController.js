import WordModel from '../models/wordModel.js';

class WordController {
  // GET /api/words - Obtener todas las palabras
  static async getAllWords(req, res) {
    try {
      const words = await WordModel.getAll();
      res.json({
        success: true,
        data: words
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener las palabras',
        error: error.message
      });
    }
  }

  // GET /api/words/:id - Obtener palabra por ID
  static async getWordById(req, res) {
    try {
      const { id } = req.params;
      const word = await WordModel.getById(id);
      
      if (!word) {
        return res.status(404).json({
          success: false,
          message: 'Palabra no encontrada'
        });
      }
      
      res.json({
        success: true,
        data: word
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener la palabra',
        error: error.message
      });
    }
  }

  // GET /api/words/search/:term - Buscar palabras
  static async searchWords(req, res) {
    try {
      const { term } = req.params;
      const words = await WordModel.search(term);
      
      res.json({
        success: true,
        data: words
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al buscar palabras',
        error: error.message
      });
    }
  }

  // POST /api/words - Crear nueva palabra
  static async createWord(req, res) {
    try {
      const { palabra_espanol, palabra_ingles } = req.body;
      
      if (!palabra_espanol || !palabra_ingles) {
        return res.status(400).json({
          success: false,
          message: 'Se requieren ambas palabras (español e inglés)'
        });
      }
      
      const newWord = await WordModel.create(palabra_espanol, palabra_ingles);
      
      res.status(201).json({
        success: true,
        message: 'Palabra creada exitosamente',
        data: newWord
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al crear la palabra',
        error: error.message
      });
    }
  }

  // PUT /api/words/:id - Actualizar palabra
  static async updateWord(req, res) {
    try {
      const { id } = req.params;
      const { palabra_espanol, palabra_ingles } = req.body;
      
      if (!palabra_espanol || !palabra_ingles) {
        return res.status(400).json({
          success: false,
          message: 'Se requieren ambas palabras (español e inglés)'
        });
      }
      
      const updatedWord = await WordModel.update(id, palabra_espanol, palabra_ingles);
      
      if (!updatedWord) {
        return res.status(404).json({
          success: false,
          message: 'Palabra no encontrada'
        });
      }
      
      res.json({
        success: true,
        message: 'Palabra actualizada exitosamente',
        data: updatedWord
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al actualizar la palabra',
        error: error.message
      });
    }
  }

  // DELETE /api/words/:id - Eliminar palabra
  static async deleteWord(req, res) {
    try {
      const { id } = req.params;
      const deleted = await WordModel.delete(id);
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Palabra no encontrada'
        });
      }
      
      res.json({
        success: true,
        message: 'Palabra eliminada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al eliminar la palabra',
        error: error.message
      });
    }
  }
}

export default WordController;
