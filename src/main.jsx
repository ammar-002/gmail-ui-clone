import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from "react-redux"
import store from './redux/store.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>

    {/* To wrap whole app, so we can use redux everywhere we want */}
  <Provider store={store} >
      <App />
  </Provider>
  </StrictMode>,
)
