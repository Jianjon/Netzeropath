import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { env } from '@xenova/transformers';

// Global AI Configuration
// Force usage of CDN for models (prevents 404s on local paths)
env.allowLocalModels = false;
env.useBrowserCache = false;
env.remoteHost = 'https://huggingface.co/';
env.remotePathTemplate = '{model}/resolve/{revision}/';
// @ts-ignore
env.backends.onnx.wasm.numThreads = 1;

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
);
