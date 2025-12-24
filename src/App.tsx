import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
    return (
        <div className="app">
            <Header />

            <main className="main-content">
                <p>Pokemon will appear here...</p>
            </main>

            <Footer />
        </div>
    );
}

export default App;