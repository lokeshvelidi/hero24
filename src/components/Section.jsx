  import React from "react";
  import { motion } from "framer-motion";
  import semi from "../assets/studenys.jpeg";
  // import logoo11 from "../assets/teacher-tutor.jpg";
  import a from "../assets/Gemini_Generated_Image_9rf1u49rf1u49rf1.png"
  import b from "../assets/Gemini_Generated_Image_jbpj02jbpj02jbpj.png"

  const Sections = () => {
    const sectionVariants = {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    const imageVariants = {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.3 } },
    };

    const textVariants = {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.2 } },
    };

    return (
    <section id="sections" className="w-full bg-[#fdfaf7] py-10 flex flex-col items-center relative">
      
      {/* Outer super long scroll container */}
      <div className="relative w-full max-w-7xl h-[500vh] mx-auto">

        {[ 
          {
            title: "For Students: Learners with Technology",
            img: semi,
            grad:"bg-gradient-to-r from-orange-600 to-amber-500",
            pointsColor:"text-orange-500",
            btn:"bg-gradient-to-r from-orange-500 to-red-500"
          },
          {
            title: "For Tutors: Teaching Scene",
            img: a,
            grad:"bg-gradient-to-r from-rose-600 to-orange-500",
            pointsColor:"text-rose-500",
            btn:"bg-gradient-to-r from-rose-500 to-orange-500"
          },
          
        ].map((sec,i)=>(
          <div key={i} className="sticky top-10 h-screen flex items-center justify-center">

            <motion.div 
              initial={{opacity:0, scale:0.9, y:50}}
              whileInView={{opacity:1, scale:1, y:0}}
              transition={{duration:0.8,ease:"easeOut"}}
              className="relative w-full max-w-6xl h-[520px] rounded-3xl overflow-hidden bg-white/70 backdrop-blur-xl shadow-2xl p-10 flex flex-col lg:flex-row items-center gap-10"
            >
              
              <motion.div 
                className="flex-1 space-y-6"
                initial={{x:-50,opacity:0}}
                whileInView={{x:0,opacity:1}}
                transition={{duration:0.7,delay:0.15}}
              >
                <h2 className={`text-4xl font-extrabold text-transparent bg-clip-text ${sec.grad}`}>
                  {sec.title}
                </h2>

                {/* you can paste same paragraph + bullet here like previous */}

              </motion.div>

              <motion.div 
                className="flex-1 flex justify-center"
                initial={{opacity:0, scale:0.8}}
                whileInView={{opacity:1, scale:1}}
                transition={{duration:0.6, delay:0.2}}
              >
                <img src={sec.img} className="rounded-2xl shadow-lg w-full max-w-md hover:scale-105 transition-all duration-300"/>
              </motion.div>

            </motion.div>

          </div>
        ))}
      </div>
    </section>
  )

  };

  export default Sections;
