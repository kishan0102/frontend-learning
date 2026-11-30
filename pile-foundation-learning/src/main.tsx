// This imports react's StrictMode component.
// Strict Mode enables additional development checks to help identify potential problems.
// react - Provides the core React APIs for building components and managing UI behaviour
// react-dom - Provides APIs for rendering React components into browser DOM
// App is the default export from the App.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// The statement searches for DOM component with id of root
// ! is a TypeScript non-null assertion operator.
// createRoot() function tells React DOM which HTML element it should mange.
//It creates a React root associated with that DOM element.
//render() method receives a React element tree describning what should be displayed
// React invokes the component to obtain its returned UI description.
// Eventaully, React DOM creates and inserts the corresponding HTML elements.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
