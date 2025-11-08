import pool from '../config/database.js';

class WordModel {
  // Obtener todas las palabras
  static async getAll() {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM palabras ORDER BY id DESC'
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Obtener palabra por ID
  static async getById(id) {
    try {
      const [rows] = await pool.query(
        'SELECT * FROM palabras WHERE id = ?',
        [id]
      );
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Buscar palabra (español o inglés)
  static async search(term) {
    try {
      const searchTerm = `%${term}%`;
      const [rows] = await pool.query(
        'SELECT * FROM palabras WHERE palabra_espanol LIKE ? OR palabra_ingles LIKE ?',
        [searchTerm, searchTerm]
      );
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Crear nueva palabra
  static async create(palabraEspanol, palabraIngles) {
    try {
      const [result] = await pool.query(
        'INSERT INTO palabras (palabra_espanol, palabra_ingles) VALUES (?, ?)',
        [palabraEspanol, palabraIngles]
      );
      return {
        id: result.insertId,
        palabra_espanol: palabraEspanol,
        palabra_ingles: palabraIngles
      };
    } catch (error) {
      throw error;
    }
  }

  // Actualizar palabra
  static async update(id, palabraEspanol, palabraIngles) {
    try {
      const [result] = await pool.query(
        'UPDATE palabras SET palabra_espanol = ?, palabra_ingles = ? WHERE id = ?',
        [palabraEspanol, palabraIngles, id]
      );
      
      if (result.affectedRows === 0) {
        return null;
      }
      
      return {
        id,
        palabra_espanol: palabraEspanol,
        palabra_ingles: palabraIngles
      };
    } catch (error) {
      throw error;
    }
  }

  // Eliminar palabra
  static async delete(id) {
    try {
      const [result] = await pool.query(
        'DELETE FROM palabras WHERE id = ?',
        [id]
      );
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }
}

export default WordModel;
