import { useState, useEffect } from 'react'
import { Search, ArrowRight, Edit2, Trash2, Plus, X, BookOpen } from 'lucide-react'
import axios from 'axios'
import './index.css'

const API_URL = 'http://localhost:3000/api'

function App() {
  const [words, setWords] = useState([])
  const [filteredWords, setFilteredWords] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    palabra_espanol: '',
    palabra_ingles: ''
  })
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [loading, setLoading] = useState(false)

  // Cargar palabras al iniciar
  useEffect(() => {
    fetchWords()
  }, [])

  // Filtrar palabras cuando cambia el término de búsqueda
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredWords(words)
    } else {
      const filtered = words.filter(word =>
        word.palabra_espanol.toLowerCase().includes(searchTerm.toLowerCase()) ||
        word.palabra_ingles.toLowerCase().includes(searchTerm.toLowerCase())
      )
      setFilteredWords(filtered)
    }
  }, [searchTerm, words])

  // Obtener todas las palabras
  const fetchWords = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/words`)
      setWords(response.data.data)
      setFilteredWords(response.data.data)
    } catch (error) {
      showMessage('error', 'Error al cargar las palabras')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Crear o actualizar palabra
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.palabra_espanol.trim() || !formData.palabra_ingles.trim()) {
      showMessage('error', 'Por favor completa ambos campos')
      return
    }

    try {
      setLoading(true)
      if (editingId) {
        // Actualizar
        await axios.put(`${API_URL}/words/${editingId}`, formData)
        showMessage('success', 'Palabra actualizada exitosamente')
      } else {
        // Crear
        await axios.post(`${API_URL}/words`, formData)
        showMessage('success', 'Palabra agregada exitosamente')
      }
      
      resetForm()
      fetchWords()
    } catch (error) {
      showMessage('error', 'Error al guardar la palabra')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Eliminar palabra
  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta palabra?')) {
      return
    }

    try {
      setLoading(true)
      await axios.delete(`${API_URL}/words/${id}`)
      showMessage('success', 'Palabra eliminada exitosamente')
      fetchWords()
    } catch (error) {
      showMessage('error', 'Error al eliminar la palabra')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  // Preparar edición
  const handleEdit = (word) => {
    setFormData({
      palabra_espanol: word.palabra_espanol,
      palabra_ingles: word.palabra_ingles
    })
    setEditingId(word.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Resetear formulario
  const resetForm = () => {
    setFormData({
      palabra_espanol: '',
      palabra_ingles: ''
    })
    setEditingId(null)
  }

  // Mostrar mensaje
  const showMessage = (type, text) => {
    setMessage({ type, text })
    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Traductor de Palabras</h1>
        <p>Traduce y organiza tus palabras favoritas</p>
      </header>

      <div className="container">
        {/* Mensajes */}
        {message.text && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Formulario */}
        <div className="form-section">
          <h2>{editingId ? 'Editar Palabra' : 'Agregar Nueva Palabra'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="espanol">Español</label>
              <input
                type="text"
                id="espanol"
                placeholder="Escribe la palabra en español"
                value={formData.palabra_espanol}
                onChange={(e) => setFormData({ ...formData, palabra_espanol: e.target.value })}
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="ingles">Inglés</label>
              <input
                type="text"
                id="ingles"
                placeholder="Escribe la palabra en inglés"
                value={formData.palabra_ingles}
                onChange={(e) => setFormData({ ...formData, palabra_ingles: e.target.value })}
                disabled={loading}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
                {editingId ? 'Actualizar' : 'Agregar'}
              </button>
              {editingId && (
                <button type="button" className="btn btn-secondary" onClick={resetForm} disabled={loading}>
                  <X size={20} />
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Búsqueda */}
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Buscar palabra en español o inglés..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="search-icon" size={24} />
          </div>
        </div>

        {/* Lista de palabras */}
        <div className="words-list">
          <h2>Diccionario ({filteredWords.length} palabras)</h2>
          
          {loading && <p style={{ textAlign: 'center', color: '#999' }}>Cargando...</p>}
          
          {!loading && filteredWords.length === 0 && (
            <div className="empty-state">
              <BookOpen size={64} />
              <p>No hay palabras en el diccionario</p>
            </div>
          )}

          {!loading && filteredWords.map((word) => (
            <div key={word.id} className="word-card">
              <div className="word-content">
                <div className="word-translations">
                  <div className="word-item">
                    <span className="word-label">Español</span>
                    <span className="word-text">{word.palabra_espanol}</span>
                  </div>
                  <ArrowRight className="arrow-icon" size={24} />
                  <div className="word-item">
                    <span className="word-label">Inglés</span>
                    <span className="word-text">{word.palabra_ingles}</span>
                  </div>
                </div>
                <div className="word-actions">
                  <button
                    className="btn btn-edit"
                    onClick={() => handleEdit(word)}
                    disabled={loading}
                  >
                    <Edit2 size={16} />
                    Editar
                  </button>
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(word.id)}
                    disabled={loading}
                  >
                    <Trash2 size={16} />
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
