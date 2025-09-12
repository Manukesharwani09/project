import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureTabs } from './components/FeatureTabs';
import { BottomCTA } from './components/BottomCTA';


function App() {
  return (
    <>

      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <FeatureTabs />
        <BottomCTA />
      </div>
    </>
  );
}

export default App;