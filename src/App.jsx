import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Terminal from "./components/Terminal";
import Projects from './components/Projects'
import Skills from "./components/Skills";
import Contact from './components/Contact'

import { useState } from "react";
import Cursor from "./components/Cursor";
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
      componentToRender = <Contact />
      break;
    default:
      componentToRender = <Terminal />;
  }
  return (

    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-cyan-300 selection:text-cyan-900">
      <div className="fixed top-0 -z-10 h-full w-full">
        <div className="relative size-full bg-slate-950">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
      </div>
      <div className="container mx-auto px-8">
        <Navbar onComponentChange={handleComponentChange} />
        <Cursor />
        {componentToRender}
        <Footer />
      </div>

    </div>
  )
}

export default App;
