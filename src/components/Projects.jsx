import {PROJECTS} from '../constants'
const Projects = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
        <h1 className="my-20 text-center text-4xl">
            <div>{PROJECTS.map((project,index)=>
            (
                <div key={index} className='mb-8 flex flex-wrap lg:justify-center'>
                    <div className='w-full max-w-xl lg:w-3/4'>
                        <h6 className='mb-2 font-semibold'>{project.title}</h6>
                        <p className='mb-4 text-neutral-400'>{project.description}</p>
                        {project.tech.map((tech,index)=>(
                            <span key={index} className='mr-2 rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-900'>
                                    {tech}
                            </span>
                        ))}
                    </div>          
                </div>
            )
            )}
            </div>
        </h1>
    </div>
  )
}

export default Projects;
