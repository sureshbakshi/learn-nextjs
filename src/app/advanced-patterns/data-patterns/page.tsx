import { Suspense } from 'react';
import Link from 'next/link';
import CodeBlock from '@/components/ui/CodeBlock';
import LearningCard from '@/components/ui/LearningCard';

// Example: Repository Pattern Implementation
interface User {
  id: string;
  name: string;
  email: string;
}

interface UserRepository {
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: Omit<User, 'id'>): Promise<User>;
  update(id: string, user: Partial<User>): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}

// Server-side repository implementation
class DatabaseUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    // Simulate database call
    await new Promise(resolve => setTimeout(resolve, 100));
    return {
      id,
      name: `User ${id}`,
      email: `user${id}@example.com`
    };
  }

  async findAll(): Promise<User[]> {
    // Simulate database call
    await new Promise(resolve => setTimeout(resolve, 200));
    return [
      { id: '1', name: 'John Doe', email: 'john@example.com' },
      { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
      { id: '3', name: 'Bob Johnson', email: 'bob@example.com' }
    ];
  }

  async create(user: Omit<User, 'id'>): Promise<User> {
    const id = Math.random().toString(36).substr(2, 9);
    return { id, ...user };
  }

  async update(id: string, user: Partial<User>): Promise<User | null> {
    const existing = await this.findById(id);
    if (!existing) return null;
    return { ...existing, ...user };
  }

  async delete(id: string): Promise<boolean> {
    // Simulate deletion
    return true;
  }
}

// Factory Pattern for Data Sources
class DataSourceFactory {
  static createUserRepository(): UserRepository {
    // In real app, this could switch between different implementations
    // based on environment, feature flags, etc.
    return new DatabaseUserRepository();
  }
}

// Service Layer Pattern
class UserService {
  constructor(private userRepository: UserRepository) {}

  async getUserProfile(id: string): Promise<User | null> {
    return await this.userRepository.findById(id);
  }

  async getAllUsers(): Promise<User[]> {
    return await this.userRepository.findAll();
  }

  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    // Add business logic here (validation, transformation, etc.)
    if (!userData.email.includes('@')) {
      throw new Error('Invalid email format');
    }
    return await this.userRepository.create(userData);
  }
}

// Data Transfer Object (DTO) Pattern
interface CreateUserDTO {
  name: string;
  email: string;
}

interface UserResponseDTO {
  id: string;
  name: string;
  email: string;
  displayName: string;
}

class UserMapper {
  static toResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      displayName: `${user.name} (${user.email})`
    };
  }

  static fromCreateDTO(dto: CreateUserDTO): Omit<User, 'id'> {
    return {
      name: dto.name,
      email: dto.email.toLowerCase().trim()
    };
  }
}

// Server Component demonstrating data patterns
async function UserList() {
  const userService = new UserService(DataSourceFactory.createUserRepository());
  const users = await userService.getAllUsers();
  const userDTOs = users.map(UserMapper.toResponseDTO);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Users (Repository Pattern)</h3>
      <div className="grid gap-2">
        {userDTOs.map((user) => (
          <div key={user.id} className="p-3 border rounded">
            <div className="font-medium">{user.displayName}</div>
            <div className="text-sm text-gray-600">ID: {user.id}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Observer Pattern for Real-time Data
class DataObserver {
  private observers: Array<(data: any) => void> = [];

  subscribe(callback: (data: any) => void) {
    this.observers.push(callback);
    return () => {
      const index = this.observers.indexOf(callback);
      if (index > -1) {
        this.observers.splice(index, 1);
      }
    };
  }

  notify(data: any) {
    this.observers.forEach(observer => observer(data));
  }
}

// Singleton Pattern for Global Data Store
class GlobalDataStore {
  private static instance: GlobalDataStore;
  private data: Map<string, any> = new Map();
  private observer = new DataObserver();

  static getInstance(): GlobalDataStore {
    if (!GlobalDataStore.instance) {
      GlobalDataStore.instance = new GlobalDataStore();
    }
    return GlobalDataStore.instance;
  }

  set(key: string, value: any) {
    this.data.set(key, value);
    this.observer.notify({ key, value, type: 'SET' });
  }

  get(key: string) {
    return this.data.get(key);
  }

  subscribe(callback: (data: any) => void) {
    return this.observer.subscribe(callback);
  }
}

export default function DataPatternsPage() {
  const repositoryCode = `// Repository Pattern
interface UserRepository {
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  create(user: Omit<User, 'id'>): Promise<User>;
  update(id: string, user: Partial<User>): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}

class DatabaseUserRepository implements UserRepository {
  async findById(id: string): Promise<User | null> {
    // Database implementation
    return await db.user.findUnique({ where: { id } });
  }
  
  async findAll(): Promise<User[]> {
    return await db.user.findMany();
  }
  
  // ... other methods
}`;

  const factoryCode = `// Factory Pattern
class DataSourceFactory {
  static createUserRepository(): UserRepository {
    const env = process.env.NODE_ENV;
    
    if (env === 'test') {
      return new MockUserRepository();
    } else if (env === 'development') {
      return new InMemoryUserRepository();
    } else {
      return new DatabaseUserRepository();
    }
  }
}`;

  const serviceCode = `// Service Layer Pattern
class UserService {
  constructor(private userRepository: UserRepository) {}

  async getUserProfile(id: string): Promise<User | null> {
    // Add business logic, validation, caching, etc.
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error('User not found');
    }
    
    // Log access for audit
    await this.logUserAccess(id);
    
    return user;
  }
  
  private async logUserAccess(userId: string) {
    // Audit logging logic
  }
}`;

  const dtoCode = `// Data Transfer Object Pattern
interface CreateUserDTO {
  name: string;
  email: string;
  age?: number;
}

interface UserResponseDTO {
  id: string;
  name: string;
  email: string;
  displayName: string;
  isActive: boolean;
}

class UserMapper {
  static toResponseDTO(user: User): UserResponseDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      displayName: \`\${user.name} (\${user.email})\`,
      isActive: user.lastLoginAt > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    };
  }
  
  static fromCreateDTO(dto: CreateUserDTO): Omit<User, 'id'> {
    return {
      name: dto.name.trim(),
      email: dto.email.toLowerCase().trim(),
      age: dto.age || null,
      createdAt: new Date()
    };
  }
}`;

  const observerCode = `// Observer Pattern for Real-time Updates
class DataObserver {
  private observers: Array<(data: any) => void> = [];

  subscribe(callback: (data: any) => void) {
    this.observers.push(callback);
    return () => {
      const index = this.observers.indexOf(callback);
      if (index > -1) {
        this.observers.splice(index, 1);
      }
    };
  }

  notify(data: any) {
    this.observers.forEach(observer => observer(data));
  }
}

// Usage in React component
'use client';
import { useEffect, useState } from 'react';

function RealTimeComponent() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const observer = new DataObserver();
    const unsubscribe = observer.subscribe((newData) => {
      setData(newData);
    });
    
    return unsubscribe;
  }, []);
  
  return <div>{JSON.stringify(data)}</div>;
}`;

  const singletonCode = `// Singleton Pattern for Global State
class GlobalDataStore {
  private static instance: GlobalDataStore;
  private data: Map<string, any> = new Map();
  private observer = new DataObserver();

  static getInstance(): GlobalDataStore {
    if (!GlobalDataStore.instance) {
      GlobalDataStore.instance = new GlobalDataStore();
    }
    return GlobalDataStore.instance;
  }

  set(key: string, value: any) {
    this.data.set(key, value);
    this.observer.notify({ key, value, type: 'SET' });
  }

  get(key: string) {
    return this.data.get(key);
  }

  subscribe(callback: (data: any) => void) {
    return this.observer.subscribe(callback);
  }
}

// Usage
const store = GlobalDataStore.getInstance();
store.set('user', { id: 1, name: 'John' });
const user = store.get('user');`;

  const commandCode = `// Command Pattern for Data Operations
interface Command {
  execute(): Promise<void>;
  undo(): Promise<void>;
}

class CreateUserCommand implements Command {
  private createdUser: User | null = null;
  
  constructor(
    private userRepository: UserRepository,
    private userData: Omit<User, 'id'>
  ) {}

  async execute(): Promise<void> {
    this.createdUser = await this.userRepository.create(this.userData);
  }

  async undo(): Promise<void> {
    if (this.createdUser) {
      await this.userRepository.delete(this.createdUser.id);
      this.createdUser = null;
    }
  }
}

class CommandInvoker {
  private history: Command[] = [];
  
  async executeCommand(command: Command): Promise<void> {
    await command.execute();
    this.history.push(command);
  }
  
  async undoLastCommand(): Promise<void> {
    const command = this.history.pop();
    if (command) {
      await command.undo();
    }
  }
}`;

  const dataPatterns = [
    {
      title: "Repository Pattern",
      description: "Encapsulates data access logic and provides a uniform interface for accessing data",
      href: "#repository",
      concepts: ["Data Abstraction", "Testability", "Separation of Concerns"]
    },
    {
      title: "Factory Pattern",
      description: "Creates data source instances based on configuration or environment",
      href: "#factory",
      concepts: ["Object Creation", "Dependency Injection", "Configuration"]
    },
    {
      title: "Service Layer",
      description: "Provides business logic layer between controllers and data access",
      href: "#service",
      concepts: ["Business Logic", "Transaction Management", "Validation"]
    },
    {
      title: "DTO Pattern",
      description: "Data Transfer Objects for API communication and data transformation",
      href: "#dto",
      concepts: ["Data Mapping", "API Design", "Type Safety"]
    },
    {
      title: "Observer Pattern",
      description: "Real-time data updates and reactive programming patterns",
      href: "#observer",
      concepts: ["Event Handling", "Real-time Updates", "Decoupling"]
    },
    {
      title: "Singleton Pattern",
      description: "Global data store and shared state management",
      href: "#singleton",
      concepts: ["Global State", "Memory Management", "Instance Control"]
    },
    {
      title: "Command Pattern",
      description: "Encapsulates data operations for undo/redo and queuing",
      href: "#command",
      concepts: ["Operation Encapsulation", "Undo/Redo", "Queue Management"]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/advanced-patterns" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Back to Advanced Patterns
          </Link>
          <h1 className="text-4xl font-bold mb-4">Data Patterns</h1>
          <p className="text-lg text-gray-600 mb-6">
            Learn essential data patterns for building scalable and maintainable Next.js applications.
            These patterns help organize data access, business logic, and state management.
          </p>
        </div>

        {/* Pattern Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {dataPatterns.map((pattern, index) => (
            <LearningCard key={index} {...pattern} />
          ))}
        </div>

        {/* Live Example */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Live Example: Repository Pattern</h2>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <Suspense fallback={<div className="animate-pulse bg-gray-200 h-32 rounded"></div>}>
              <UserList />
            </Suspense>
          </div>
        </div>

        {/* Pattern Implementations */}
        <div className="space-y-12">
          <section id="repository">
            <h2 className="text-2xl font-bold mb-4">Repository Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Repository pattern encapsulates data access logic and provides a uniform interface 
              for accessing data from different sources (database, API, cache, etc.).
            </p>
            <CodeBlock code={repositoryCode} language="typescript" />
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Benefits:</h4>
              <ul className="list-disc list-inside text-blue-800 space-y-1">
                <li>Testability - Easy to mock for unit tests</li>
                <li>Flexibility - Switch between different data sources</li>
                <li>Separation of concerns - Business logic separate from data access</li>
                <li>Consistency - Uniform interface across different entities</li>
              </ul>
            </div>
          </section>

          <section id="factory">
            <h2 className="text-2xl font-bold mb-4">Factory Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Factory pattern creates instances of data repositories or services based on 
              configuration, environment, or runtime conditions.
            </p>
            <CodeBlock code={factoryCode} language="typescript" />
            <div className="mt-4 p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-900 mb-2">Use Cases:</h4>
              <ul className="list-disc list-inside text-green-800 space-y-1">
                <li>Environment-specific implementations (dev, test, prod)</li>
                <li>Feature flag-based data sources</li>
                <li>Database connection pooling</li>
                <li>Multi-tenant data source selection</li>
              </ul>
            </div>
          </section>

          <section id="service">
            <h2 className="text-2xl font-bold mb-4">Service Layer Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Service Layer pattern provides a layer of business logic between your controllers 
              and data access layer, handling validation, transformation, and business rules.
            </p>
            <CodeBlock code={serviceCode} language="typescript" />
            <div className="mt-4 p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">Responsibilities:</h4>
              <ul className="list-disc list-inside text-purple-800 space-y-1">
                <li>Business logic and validation</li>
                <li>Transaction management</li>
                <li>Data transformation and aggregation</li>
                <li>Cross-cutting concerns (logging, caching, security)</li>
              </ul>
            </div>
          </section>

          <section id="dto">
            <h2 className="text-2xl font-bold mb-4">Data Transfer Object (DTO) Pattern</h2>
            <p className="text-gray-600 mb-6">
              DTOs define the structure of data transferred between different layers of your application, 
              providing type safety and data transformation capabilities.
            </p>
            <CodeBlock code={dtoCode} language="typescript" />
            <div className="mt-4 p-4 bg-orange-50 rounded-lg">
              <h4 className="font-semibold text-orange-900 mb-2">Advantages:</h4>
              <ul className="list-disc list-inside text-orange-800 space-y-1">
                <li>API contract definition</li>
                <li>Data validation and transformation</li>
                <li>Version compatibility</li>
                <li>Security - expose only necessary fields</li>
              </ul>
            </div>
          </section>

          <section id="observer">
            <h2 className="text-2xl font-bold mb-4">Observer Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Observer pattern enables real-time data updates by allowing objects to subscribe 
              to and receive notifications when data changes occur.
            </p>
            <CodeBlock code={observerCode} language="typescript" />
            <div className="mt-4 p-4 bg-red-50 rounded-lg">
              <h4 className="font-semibold text-red-900 mb-2">Real-time Features:</h4>
              <ul className="list-disc list-inside text-red-800 space-y-1">
                <li>Live data updates without polling</li>
                <li>Event-driven architecture</li>
                <li>Loose coupling between components</li>
                <li>WebSocket integration patterns</li>
              </ul>
            </div>
          </section>

          <section id="singleton">
            <h2 className="text-2xl font-bold mb-4">Singleton Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Singleton pattern ensures a class has only one instance and provides global access 
              to it, useful for shared state management and resource coordination.
            </p>
            <CodeBlock code={singletonCode} language="typescript" />
            <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Considerations:</h4>
              <ul className="list-disc list-inside text-yellow-800 space-y-1">
                <li>Use sparingly - can make testing difficult</li>
                <li>Consider dependency injection alternatives</li>
                <li>Be careful with server-side rendering</li>
                <li>Memory leaks if not properly managed</li>
              </ul>
            </div>
          </section>

          <section id="command">
            <h2 className="text-2xl font-bold mb-4">Command Pattern</h2>
            <p className="text-gray-600 mb-6">
              The Command pattern encapsulates data operations as objects, enabling features like 
              undo/redo, operation queuing, and transaction management.
            </p>
            <CodeBlock code={commandCode} language="typescript" />
            <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
              <h4 className="font-semibold text-indigo-900 mb-2">Advanced Features:</h4>
              <ul className="list-disc list-inside text-indigo-800 space-y-1">
                <li>Undo/Redo functionality</li>
                <li>Operation queuing and batching</li>
                <li>Audit trail and logging</li>
                <li>Transactional operations</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Best Practices */}
        <div className="mt-12 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Best Practices for Data Patterns</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-2 text-green-700">✅ Do</h3>
              <ul className="space-y-2 text-sm">
                <li>• Use TypeScript interfaces for data contracts</li>
                <li>• Implement proper error handling in repositories</li>
                <li>• Use dependency injection for testability</li>
                <li>• Validate data at service layer boundaries</li>
                <li>• Implement proper logging and monitoring</li>
                <li>• Use DTOs for API communication</li>
                <li>• Consider caching strategies at appropriate layers</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-700">❌ Don't</h3>
              <ul className="space-y-2 text-sm">
                <li>• Mix business logic with data access code</li>
                <li>• Expose internal data models directly via APIs</li>
                <li>• Create overly complex inheritance hierarchies</li>
                <li>• Ignore transaction boundaries</li>
                <li>• Use singletons excessively</li>
                <li>• Forget to handle connection pooling</li>
                <li>• Skip input validation and sanitization</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}