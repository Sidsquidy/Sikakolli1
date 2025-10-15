import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProjectSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  
  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => base44.entities.Project.list(),
    initialData: [],
  });

  const project = projects[0];

  if (isLoading || !project) return null;

  return (
    <section id="project" className="py-32 bg-zinc-950 relative overflow-hidden">
      {/* Parallax floating elements */}
      <motion.div
        style={{ y }}
        className="absolute top-40 left-20 opacity-5 pointer-events-none"
      >
        <div className="w-32 h-32 bg-white rounded-full blur-3xl"></div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            My Work
          </h2>
          <div className="w-24 h-1 bg-white mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl overflow-hidden"
          >
            <div className="h-96 overflow-hidden relative">
              <motion.img
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68eef602f941d6a9736b6372/0ea2b9d0b_Facetune_26-04-2025-13-10-55.jpg"
                alt="Project Vikas"
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-8 md:p-12 text-center">
              <h3 className="text-4xl font-bold text-white mb-6">Project Vikas</h3>
              
              <p className="text-gray-300 leading-relaxed mb-8 text-xl max-w-3xl mx-auto">
                Initiated a movement that went viral for creating opportunities to legal aid organizations in India.
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {["Legal Access", "Social Justice", "Nonprofit Leadership", "Community Development", "Youth Empowerment"].map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="px-4 py-2 bg-white/10 text-gray-300 rounded-full text-sm border border-white/20"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  asChild
                  className="bg-white text-black hover:bg-gray-200 py-6 px-12 text-lg rounded-xl"
                >
                  <a href="https://projectvikas.org" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    Visit Project Vikas
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}