import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
        
        {/* Image - Descriptive alt text for accessibility */}
        {/* If image fails, placeholder will be used by browser, but we assume URLs are valid */}
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Floating Action Button style link */}
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary/50"
              onClick={(e) => e.stopPropagation()}
            >
              <ArrowUpRight className="w-5 h-5 text-white" />
            </a>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold font-display text-white group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider border border-white/10 px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
        <p className="text-muted-foreground line-clamp-2">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}
