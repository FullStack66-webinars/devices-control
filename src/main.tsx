import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import {BrowserRouter} from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import {OperationBtnContext} from "./components/OperationBtnContext";

const queryClient = new QueryClient();
const rootElement = document.getElementById('root')

if (rootElement === null) {
  throw new Error('Root element with id "root" was not found')
}

createRoot(rootElement).render(
  <StrictMode>
      <QueryClientProvider client={queryClient}>
      <BrowserRouter>
          <OperationBtnContext>
    <App/>
          </OperationBtnContext>
      </BrowserRouter>
      </QueryClientProvider>
  </StrictMode>,
)
