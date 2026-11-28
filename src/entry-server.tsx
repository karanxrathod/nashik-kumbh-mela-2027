import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * Renders the static landing page shell during production build so search engines
 * and AI/LLM crawlers receive semantic HTML immediately without executing JS.
 */
export function renderLandingHtml(): string {
  return renderToString(<App initialRoute="landing" />);
}
