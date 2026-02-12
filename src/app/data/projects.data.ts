import type { Project } from '@/features/projects/types/project.types';
import { techStackData } from './techStack.data';

export const projectsData: Project[] = [
  {
    id: '1',
    type: 'api',
    title: 'E-Commerce API',
    description:
      'RESTful API pour plateforme e-commerce avec authentification JWT et gestion des paiements',
    tags: [
      techStackData.find((t) => t.name === 'Node.js')!,
      techStackData.find((t) => t.name === 'Express')!,
      techStackData.find((t) => t.name === 'PostgreSQL')!,
    ],
    baseUrl: '/api/v1',
    endpoints: [
      { method: 'GET', path: '/products', description: 'Liste tous les produits' },
      { method: 'POST', path: '/products', description: 'Créer un produit' },
      { method: 'GET', path: '/products/:id', description: "Détails d'un produit" },
      { method: 'PUT', path: '/products/:id', description: 'Mettre à jour un produit' },
      { method: 'DELETE', path: '/products/:id', description: 'Supprimer un produit' },
    ],
  },
  {
    id: '2',
    type: 'architecture',
    title: 'Microservices Architecture',
    description:
      'Architecture distribuée avec API Gateway, service mesh et event-driven communication',
    tags: [
      techStackData.find((t) => t.name === 'Docker')!,
      techStackData.find((t) => t.name === 'Kubernetes')!,
      techStackData.find((t) => t.name === 'Microservices')!,
    ],
    diagramSvg: `
      <svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:rgba(16, 185, 129, 0.3);stop-opacity:1" />
            <stop offset="100%" style="stop-color:rgba(16, 185, 129, 0.1);stop-opacity:1" />
          </linearGradient>
        </defs>

        <!-- API Gateway -->
        <rect x="320" y="20" width="160" height="60" rx="8" fill="url(#nodeGradient)" stroke="#10B981" stroke-width="2"/>
        <text x="400" y="55" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="14">API Gateway</text>

        <!-- Auth Service -->
        <rect x="100" y="150" width="140" height="60" rx="8" fill="url(#nodeGradient)" stroke="#10B981" stroke-width="2"/>
        <text x="170" y="185" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="12">Auth Service</text>

        <!-- Product Service -->
        <rect x="330" y="150" width="140" height="60" rx="8" fill="url(#nodeGradient)" stroke="#10B981" stroke-width="2"/>
        <text x="400" y="185" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="12">Product Service</text>

        <!-- Order Service -->
        <rect x="560" y="150" width="140" height="60" rx="8" fill="url(#nodeGradient)" stroke="#10B981" stroke-width="2"/>
        <text x="630" y="185" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="12">Order Service</text>

        <!-- Databases -->
        <ellipse cx="170" cy="300" rx="60" ry="30" fill="rgba(59, 130, 246, 0.2)" stroke="#3B82F6" stroke-width="2"/>
        <text x="170" y="305" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="11">PostgreSQL</text>

        <ellipse cx="400" cy="300" rx="60" ry="30" fill="rgba(16, 185, 129, 0.2)" stroke="#10B981" stroke-width="2"/>
        <text x="400" y="305" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="11">MongoDB</text>

        <ellipse cx="630" cy="300" rx="60" ry="30" fill="rgba(239, 68, 68, 0.2)" stroke="#EF4444" stroke-width="2"/>
        <text x="630" y="305" text-anchor="middle" fill="#F8FAFC" font-family="monospace" font-size="11">Redis</text>

        <!-- Connections -->
        <line x1="400" y1="80" x2="170" y2="150" stroke="#10B981" stroke-width="2" opacity="0.6"/>
        <line x1="400" y1="80" x2="400" y2="150" stroke="#10B981" stroke-width="2" opacity="0.6"/>
        <line x1="400" y1="80" x2="630" y2="150" stroke="#10B981" stroke-width="2" opacity="0.6"/>

        <line x1="170" y1="210" x2="170" y2="270" stroke="#3B82F6" stroke-width="2" opacity="0.6"/>
        <line x1="400" y1="210" x2="400" y2="270" stroke="#10B981" stroke-width="2" opacity="0.6"/>
        <line x1="630" y1="210" x2="630" y2="270" stroke="#EF4444" stroke-width="2" opacity="0.6"/>
      </svg>
    `,
  },
  {
    id: '3',
    type: 'code',
    title: 'Authentication Middleware',
    description: 'Middleware JWT avec refresh token et rate limiting',
    tags: [
      techStackData.find((t) => t.name === 'TypeScript')!,
      techStackData.find((t) => t.name === 'Node.js')!,
    ],
    language: 'typescript',
    codeSnippet: `import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface JwtPayload {
  userId: string;
  role: string;
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        error: 'Token manquant'
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as JwtPayload;

    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      error: 'Token invalide'
    });
  }
};`,
  },
];
