import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import App from './App.jsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import ReactDOM from "react-dom/client";
const queryClient = new QueryClient();
createRoot(document.getElementById('root')).render(
  <Router><QueryClientProvider client={queryClient}> <App /></QueryClientProvider></Router>
   
  
)

