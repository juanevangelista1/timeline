import React from 'react';
import ReactDOM from 'react-dom/client';
import { Timeline } from './components/Timeline';
import timelineItems from './utils/timelineItems.js';
import './app.css';

function App() {
	return (
		<div>
			<header style={{ padding: '20px', textAlign: 'center', color: '#d1d1d1' }}>
				<h1>Timeline</h1>
			</header>
			<main style={{ padding: '0 20px 20px' }}>
				<Timeline initialItems={timelineItems} />
			</main>
		</div>
	);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
