import { WordForm } from './components/WordForm';
import { WordList } from './components/WordList';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <WordForm />
        <WordList />
      </div>
    </div>
  );
}

export default App;
