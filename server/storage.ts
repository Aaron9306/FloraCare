import { type Plant, type InsertPlant, type Task, type InsertTask, type Article, type InsertArticle } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Plants
  getPlants(): Promise<Plant[]>;
  getPlant(id: string): Promise<Plant | undefined>;
  createPlant(plant: InsertPlant): Promise<Plant>;
  updatePlant(id: string, updates: Partial<InsertPlant>): Promise<Plant | undefined>;
  deletePlant(id: string): Promise<boolean>;
  
  // Tasks
  getTasks(): Promise<Task[]>;
  getTasksByPlantId(plantId: string): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
  
  // Articles
  getArticles(): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
}

export class MemStorage implements IStorage {
  private plants: Map<string, Plant>;
  private tasks: Map<string, Task>;
  private articles: Map<string, Article>;

  constructor() {
    this.plants = new Map();
    this.tasks = new Map();
    this.articles = new Map();
    
    // Initialize with some sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample plants
    const plant1: Plant = {
      id: randomUUID(),
      name: "Fiddle Leaf Fig",
      species: "Ficus lyrata",
      imageUrl: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
      moistureLevel: 75,
      lastWatered: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      wateringFrequency: 7,
      status: "healthy",
      location: "Living room",
      notes: null,
      createdAt: new Date(),
    };
    
    const plant2: Plant = {
      id: randomUUID(),
      name: "Monstera Deliciosa",
      species: "Monstera deliciosa",
      imageUrl: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
      moistureLevel: 25,
      lastWatered: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
      wateringFrequency: 7,
      status: "needs_water",
      location: "Bedroom",
      notes: null,
      createdAt: new Date(),
    };
    
    const plant3: Plant = {
      id: randomUUID(),
      name: "Succulent Garden",
      species: "Mixed succulents",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
      moistureLevel: 45,
      lastWatered: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
      wateringFrequency: 14,
      status: "healthy",
      location: "Kitchen",
      notes: null,
      createdAt: new Date(),
    };
    
    const plant4: Plant = {
      id: randomUUID(),
      name: "Snake Plant",
      species: "Sansevieria trifasciata",
      imageUrl: "https://images.unsplash.com/photo-1604937455095-ef2fe4d87af7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
      moistureLevel: 95,
      lastWatered: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      wateringFrequency: 14,
      status: "overwatered",
      location: "Office",
      notes: null,
      createdAt: new Date(),
    };
    
    this.plants.set(plant1.id, plant1);
    this.plants.set(plant2.id, plant2);
    this.plants.set(plant3.id, plant3);
    this.plants.set(plant4.id, plant4);
    
    // Sample tasks
    const task1: Task = {
      id: randomUUID(),
      plantId: plant2.id,
      type: "water",
      title: "Water Monstera",
      description: "Overdue by 1 day",
      dueDate: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
      completed: false,
      createdAt: new Date(),
    };
    
    const task2: Task = {
      id: randomUUID(),
      plantId: null,
      type: "prune",
      title: "Prune Peace Lily",
      description: "Due today",
      dueDate: new Date(),
      completed: false,
      createdAt: new Date(),
    };
    
    const task3: Task = {
      id: randomUUID(),
      plantId: null,
      type: "temperature",
      title: "Check temperature",
      description: "Living room plants",
      dueDate: new Date(),
      completed: false,
      createdAt: new Date(),
    };
    
    this.tasks.set(task1.id, task1);
    this.tasks.set(task2.id, task2);
    this.tasks.set(task3.id, task3);
    
    // Sample articles
    const article1: Article = {
      id: randomUUID(),
      title: "The Complete Guide to Humidity for Houseplants",
      excerpt: "Learn how to create the perfect humid environment for your tropical plants...",
      content: "Complete guide content here...",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      readTime: 5,
      category: "care",
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    };
    
    const article2: Article = {
      id: randomUUID(),
      title: "When and How to Repot Your Plants",
      excerpt: "Signs your plant needs a new home and step-by-step repotting instructions...",
      content: "Repotting guide content here...",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      readTime: 8,
      category: "care",
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    };
    
    const article3: Article = {
      id: randomUUID(),
      title: "Creating Beautiful Indoor Plant Arrangements",
      excerpt: "Design tips for arranging plants by light needs, size, and visual appeal...",
      content: "Plant arrangement guide content here...",
      imageUrl: "https://images.unsplash.com/photo-1463320726281-696a485928c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
      readTime: 6,
      category: "design",
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    };
    
    this.articles.set(article1.id, article1);
    this.articles.set(article2.id, article2);
    this.articles.set(article3.id, article3);
  }

  // Plants
  async getPlants(): Promise<Plant[]> {
    return Array.from(this.plants.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getPlant(id: string): Promise<Plant | undefined> {
    return this.plants.get(id);
  }

  async createPlant(insertPlant: InsertPlant): Promise<Plant> {
    const id = randomUUID();
    const plant: Plant = { 
      ...insertPlant, 
      id, 
      createdAt: new Date(),
      lastWatered: insertPlant.lastWatered || null,
      status: insertPlant.status || "healthy",
    };
    this.plants.set(id, plant);
    return plant;
  }

  async updatePlant(id: string, updates: Partial<InsertPlant>): Promise<Plant | undefined> {
    const plant = this.plants.get(id);
    if (!plant) return undefined;
    
    const updatedPlant = { ...plant, ...updates };
    this.plants.set(id, updatedPlant);
    return updatedPlant;
  }

  async deletePlant(id: string): Promise<boolean> {
    return this.plants.delete(id);
  }

  // Tasks
  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values()).sort((a, b) => 
      new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    );
  }

  async getTasksByPlantId(plantId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter(task => task.plantId === plantId)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = { 
      ...insertTask, 
      id, 
      createdAt: new Date(),
      description: insertTask.description || null,
      completed: insertTask.completed || false,
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  // Articles
  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getArticle(id: string): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async createArticle(insertArticle: InsertArticle): Promise<Article> {
    const id = randomUUID();
    const article: Article = { ...insertArticle, id, createdAt: new Date() };
    this.articles.set(id, article);
    return article;
  }
}

export const storage = new MemStorage();
