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
  app.get(api.inquiries.list.path, async (req, res) => {
    const inquiries = await storage.getInquiries();
    res.json(inquiries);
  });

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

  app.post(api.projects.create.path, async (req, res) => {
    try {
      const input = api.projects.create.input.parse(req.body);
      const project = await storage.createProject(input);
      res.status(201).json(project);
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

  // Testimonials
  app.get(api.testimonials.list.path, async (req, res) => {
    const testimonials = await storage.getTestimonials();
    res.json(testimonials);
  });

  // Subscribers
  app.get(api.subscribers.list.path, async (req, res) => {
    const subscribers = await storage.getSubscribers();
    res.json(subscribers);
  });

  app.post(api.subscribers.subscribe.path, async (req, res) => {
    try {
      const input = api.subscribers.subscribe.input.parse(req.body);
      const subscriber = await storage.createSubscriber(input);
      res.status(201).json(subscriber);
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

  app.post(api.subscribers.reachOut.path, async (req, res) => {
    try {
      const input = api.subscribers.reachOut.input.parse(req.body);
      // In a real app, this would send emails. For now, we simulate success.
      console.log(`Simulating reach out to all subscribers: ${input.subject}`);
      res.json({ success: true, message: "Emails queued for delivery" });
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
        content: "Limux.agency transformed our digital presence. The conversion rates doubled within a month.",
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
