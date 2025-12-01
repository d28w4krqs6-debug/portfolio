import React from 'react';

const techStack = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Node',
  'Express', 'Bootstrap', 'jQuery', 'PHP',
  'MySQL', 'MongoDB', 'Git', 'Firebase'
];

const Technologies = () => {
  return (
    <section className=" carousel-container py-10 px-4 text-center overflow-hidden">
      <h2 className="text-2xl font-bold text-neutral-800 mb-6">
        Technologies I use
      </h2>
      <div className=" carousel flex gap-3 font-serif animate-scroll-x whitespace-nowrap">
        {[...techStack, ...techStack].map((tech, index) => (
          <span
            key={index}
            className="bg-neutral-700 text-white px-4 py-2 rounded-sm text-sm hover:bg-cyan-600 transition duration-500"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Technologies;