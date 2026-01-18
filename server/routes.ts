import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Inquiries
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Projects
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  // Testimonials
  app.get(api.testimonials.list.path, async (req, res) => {
    const testimonials = await storage.getTestimonials();
    res.json(testimonials);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    const seedProjects = [
      {
        title: "Neon Horizon",
        description: "A futuristic fintech platform visualization.",
        category: "UI/UX Design",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426",
      },
      {
        title: "EcoSphere",
        description: "Sustainable branding identity for a global NGO.",
        category: "Branding",
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2070",
      },
      {
        title: "Velocity",
        description: "High-performance automotive e-commerce experience.",
        category: "Web Development",
        imageUrl: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=2070",
      },
      {
        title: "Zenith AI",
        description: "Dashboard interface for an AI analytics tool.",
        category: "Product Design",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070",
      }
    ];

    for (const p of seedProjects) {
      await storage.createProject(p);
    }
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    const seedTestimonials = [
      {
        name: "Sarah Jenkins",
        role: "CMO",
        company: "TechFlow",
        country: "USA",
        content: "Limux transformed our digital presence. The conversion rates doubled within a month.",
        avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
      },
      {
        name: "Marcus Chen",
        role: "Founder",
        company: "Orbital",
        country: "Singapore",
        content: "World-class design and execution. They truly understand the global market.",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      },
      {
        name: "Elena Rodriguez",
        role: "Director",
        company: "Artisana",
        country: "Spain",
        content: "A partner that cares about every pixel. Highly recommended for premium brands.",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      }
    ];

    for (const t of seedTestimonials) {
      await storage.createTestimonial(t);
    }
  }
}
