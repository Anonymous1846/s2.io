import React from 'react';
import { Helmet } from 'react-helmet';
import { EXPERIENCE } from '../constants';

const Experience = () => {
  return (
    <div className="relative flex justify-center items-start">
      <Helmet>
        <title>Sharath Sunil | Projects</title>
      </Helmet>

      {/* Vertical Line */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-[1px] bg-gray-700 h-full"></div>

      {/* Content Wrapper */}
      <div className="flex flex-col gap-2 w-full max-w-screen-lg px-4">
        {EXPERIENCE.map((exp, index) => (
          <div key={index} className="relative">
            {/* Horizontal Line */}
            {index % 2 === 0 ? (
              <div className="absolute left-[498px] top-1/2 transform -translate-y-1/2 w-[48px] h-[1px] bg-gray-700"></div>
            ) : (
              <div className="absolute right-[498px] top-1/2 transform -translate-y-1/2 w-[48px] h-[1px] bg-gray-700"></div>
            )}

            {/* Experience Box */}
            <div
              className={`my-2 p-2 rounded-lg relative border border-gray-500 ${
                index % 2 === 0 ? 'ml-auto' : 'mr-auto'
              }`}
              style={{ width: '45%' }}
            >
              <h2 className="text-2xl font-bold">{exp.title}</h2>
              <small>
                {exp.date}, {exp.role}
              </small>
              <hr className="my-2" />
              <p className="text-sm my-2">{exp.description}</p>
              <div className="flex items-center">
                <p className="text-sm inline-block">Expertise: {exp.tech.join(', ')}</p>
              </div>
              {exp.url && (
                <a
                  href={exp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-900"
                >
                  Read more
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
