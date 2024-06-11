import { INTRO } from '../constants';
import profilePic from "../assets/sharath-profile.jpeg";

const Terminal = () => {
  return (
    <div className="border-b border-neutral-900 pb-4 lg:mb-35">
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">
            <h1 className="pb-16 text-4xl font-thin tracking-tight lg:mt-16 lg:text-8xl">Sharath Sunil</h1>
            <span className="text-center font-bold from-purple-600 via-pink-600 to-blue-600 bg-gradient-to-r bg-clip-text text-transparent">Cybersecurity Enthusiast | Developer | Human Being</span>
            <p className='my-2 max-w-xl py-6 tracking-tighter'>
              {INTRO}
            </p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:p-8">
  <img src={profilePic} alt="Picture of Mr. Sharath Sunil" className="max-w-xs max-h-120 object-contain rounded-lg border-4 bg-gradient-to-r from-purple-500 to-blue-500" />
</div>
      </div>
    </div>
  );
};

export default Terminal;