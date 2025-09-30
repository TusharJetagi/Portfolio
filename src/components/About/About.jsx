import React from "react";
import { Typewriter } from "react-simple-typewriter";
import profileImage from "../../assets/profile.png";

function About() {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[12vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Tushar Jetagi
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <Typewriter
              words={[
                "Web Developer",
                "Frontend Developer",
                "MERN Stack Developer",
              ]}
              loop={0} // 0 = infinite loop
              typeSpeed={100} // same as speed
              deleteSpeed={50} // same as eraseSpeed
              delaySpeed={2000} // same as eraseDelay
              cursor
              cursorStyle="|"
            />
          </h3>

          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I'm a passionate Full-Stack Developer with a solid foundation in
            building responsive, user-friendly web applications. I enjoy working
            on both the front end and back end, with a strong focus on the MERN
            stack and modern web technologies. Through my academic work and
            personal projects, I've gained practical experience in creating
            scalable solutions and delivering smooth, intuitive user
            experiences.
          </p>

          <a
            href="https://drive.google.com/file/d/1r36kYm08Rpp9UwU3pLssqRGoWecQ3c2J/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 20px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-[25rem] md:h-[25rem] border-4 border-purple-700 rounded-full">
            <img
              src={profileImage}
              alt="Tushar Jetagi"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
