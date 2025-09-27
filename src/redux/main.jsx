import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './redux/app.jsx';
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App/>
  </Provider>,
)