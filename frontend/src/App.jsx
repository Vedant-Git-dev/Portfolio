import Masthead from './components/Masthead';
import Hero from './components/Hero';
import Systems from './components/Systems';
import Principles from './components/Principles';
import Apparatus from './components/Apparatus';
import Contact from './components/Contact';
import { useTheme } from './hooks/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a className="skip" href="#opening">
        Skip to content
      </a>
      <Masthead theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Systems />
        <Principles />
        <Apparatus />
        <Contact />
      </main>
    </>
  );
}

export default App;