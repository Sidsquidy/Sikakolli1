import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, Mountain, Camera, Music, Droplet, Scale } from "lucide-react";

const interests = [
  {
    icon: Scale,
    title: "Law",
    description: "Exploring legal systems and social justice"
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Capturing moments and perspectives through the lens"
  },
  {
    icon: Mountain,
    title: "Adrenaline Sports",
    description: "Skiing and extreme sports enthusiast"
  },
  {
    icon: Leaf,
    title: "Vegan Cooking",
    description: "Creating plant-based culinary experiences"
  },
  {
    icon: Droplet,
    title: "Hydroponics",
    description: "Managing my own hydroponic garden system"
  },
  {
    icon: Music,
    title: "Music",
    description: "Exploring sounds and rhythms"
  }
];

export default function AboutSection() {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section id="about" className="py-32 bg-black relative overflow-hidden">
      {/* Floating animated gavel */}
      <motion.div
        style={{ rotate, scale }}
        className="absolute top-20 right-10 opacity-10 pointer-events-none"
      >
        <Scale className="w-64 h-64 text-white" />
      </motion.div>

      <motion.div
        style={{ rotate: useTransform(scrollYProgress, [0, 1], [360, 0]) }}
        className="absolute bottom-20 left-10 opacity-10 pointer-events-none"
      >
        <Scale className="w-48 h-48 text-white" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white text-center">
            About Me
          </h2>
          <div className="w-24 h-1 bg-white mx-auto mb-12"></div>
          
          <div className="space-y-6 text-lg text-gray-400 leading-relaxed text-center">
            <p>
              I'm a senior at Alliance Academy for Innovation, passionate about creating impact through 
              social entrepreneurship while pursuing my diverse interests in law, photography, extreme sports, 
              and sustainable living.
            </p>
            <p>
              Founder of <span className="text-white font-semibold">Project Vikas</span>, a nonprofit 
              dedicated to improving legal access in rural India. Beyond my work in social impact, I'm 
              an avid photographer capturing the world through unique perspectives, a skiing enthusiast 
              chasing adrenaline, and a vegan chef experimenting with plant-based cuisine.
            </p>
            <p>
              I also manage my own hydroponic garden, combining my interest in sustainability with 
              hands-on innovation. When I'm not working on projects or behind the camera, you'll find 
              me exploring music production or studying law and its role in creating equitable societies.
            </p>
          </div>

          {/* Large portrait with black and white effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68eef602f941d6a9736b6372/946090b5d_AdobeExpress-file1-modified.png"
              alt="Siddarth Sikakolli"
              className="w-full max-w-2xl mx-auto hover:scale-105 transition-all duration-700 rounded-2xl"
            />
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="group"
            >
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 h-full text-center">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="inline-block"
                >
                  <interest.icon className="w-10 h-10 text-white mb-4 mx-auto" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-white">{interest.title}</h3>
                <p className="text-gray-400">{interest.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}