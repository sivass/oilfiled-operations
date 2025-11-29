import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'

import App from './App'
import './index.css'
import { store } from '@/infrastructure/store'
import { loadSessionFromStorage } from '@/infrastructure/store/slices/userSessionSlice'

store.dispatch(loadSessionFromStorage())

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)

