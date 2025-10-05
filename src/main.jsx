import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'          // importa el componente principal
import './index.css'                 // opcional, si tenés un archivo de estilos globales
import "bootstrap/dist/css/bootstrap.min.css";
// Renderiza el componente <App /> dentro del div con id="root" en index.html
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)