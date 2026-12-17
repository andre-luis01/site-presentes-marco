import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app';
import './index.css';

const root_element = document.getElementById('root');
if (!root_element) throw new Error('Elemento #root não encontrado');

createRoot(root_element).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
