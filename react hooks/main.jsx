import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import State from './usestate.jsx'
import Effect from './effect.jsx'
import App from './context.jsx'
import Ref from './useRef.jsx'
import Redu from './useReducer.jsx'
import Call from './callback.jsx'
import RR from './withore.jsx'
import Withoutmemo from './withoutusememo.jsx'
import Usememo from './usememo.jsx'
import UseCounter from './usecounter.jsx'
import Custom from './customhook.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Custom />
  </StrictMode>,
)
