import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Terminal from "./components/Terminal";
import Projects from './components/Projects'
import Skills from "./components/Skills";
import Contact from './components/Contact'

import { useState } from "react";
const App = () => {
  const [currentComponent, setCurrentComponent] = useState('Terminal');

  const handleComponentChange = (componentName) => {
    setCurrentComponent(componentName);
  }

  let componentToRender;
  switch (currentComponent) {
    case 'Terminal':
      componentToRender = <Terminal />;
      break;
    case 'Skills':
      componentToRender = <Skills />;
      break;
    case 'Projects':
      componentToRender = <Projects />;
    break;
    case 'Contact':
      componentToRender = <Contact/>
      break;
    default:
      componentToRender = <Terminal />;
  }
  return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
      <div className="fixed top-0 -z-10 h-full w-full">
      <div class="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
     
      </div>
    
       <div className="container mx-auto px-8">
        <Navbar onComponentChange={handleComponentChange} />
        {componentToRender}
        <Footer/>
      </div>
      
    </div>
  )
}

export default App;
