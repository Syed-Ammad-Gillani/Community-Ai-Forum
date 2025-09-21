import { User, Post, Comment } from '@/types';

export const mockUsers: User[] = [
  {
    id: '1',
    username: 'ai_researcher',
    email: 'researcher@example.com',
    avatar: '👨‍🔬',
    bio: 'AI researcher passionate about machine learning and neural networks',
    score: 1250,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    username: 'tech_enthusiast',
    email: 'tech@example.com',
    avatar: '🚀',
    bio: 'Full-stack developer exploring the intersection of AI and web tech',
    score: 980,
    createdAt: '2024-02-01T14:30:00Z'
  },
  {
    id: '3',
    username: 'data_scientist',
    email: 'data@example.com',
    avatar: '📊',
    bio: 'Data scientist working on predictive models and analytics',
    score: 1120,
    createdAt: '2024-01-20T09:15:00Z'
  },
  {
    id: '4',
    username: 'ml_engineer',
    email: 'ml@example.com',
    avatar: '🤖',
    bio: 'ML engineer building production AI systems',
    score: 1400,
    createdAt: '2024-01-10T16:45:00Z'
  },
  {
    id: '5',
    username: 'ai_startup',
    email: 'startup@example.com',
    avatar: '💡',
    bio: 'Building the next generation of AI-powered applications',
    score: 750,
    createdAt: '2024-02-10T11:20:00Z'
  }
];

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'The Future of Large Language Models: What\'s Next After GPT-4?',
    content: 'As we\'ve seen tremendous progress with large language models, I\'m curious about what the community thinks will be the next breakthrough. Will we see models that can reason better, or will the focus shift to efficiency and specialized applications?\n\nSome areas I\'m particularly interested in:\n- Multimodal capabilities\n- Reasoning and logic\n- Energy efficiency\n- Domain-specific fine-tuning\n\nWhat are your thoughts on where LLMs are heading?',
    tags: ['llm', 'gpt', 'future-tech', 'machine-learning'],
    userId: '1',
    user: mockUsers[0],
    votes: [
      { id: '1', userId: '2', type: 'up', targetType: 'post', targetId: '1', createdAt: '2024-03-15T10:30:00Z' },
      { id: '2', userId: '3', type: 'up', targetType: 'post', targetId: '1', createdAt: '2024-03-15T11:00:00Z' },
      { id: '3', userId: '4', type: 'up', targetType: 'post', targetId: '1', createdAt: '2024-03-15T12:00:00Z' }
    ],
    commentCount: 8,
    createdAt: '2024-03-15T10:00:00Z',
    updatedAt: '2024-03-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Building AI-Powered Web Applications: Best Practices and Tools',
    content: 'I\'ve been working on integrating AI capabilities into web applications and wanted to share some insights and get feedback from the community.\n\n**Key considerations:**\n\n1. **API Selection**: OpenAI, Anthropic, or local models?\n2. **Cost Management**: How do you handle usage spikes?\n3. **Latency**: Strategies for real-time applications\n4. **Privacy**: Handling sensitive data\n\nI\'ve found that combining multiple AI services with a fallback system works well. What\'s your experience?',
    tags: ['web-development', 'ai-integration', 'api', 'best-practices'],
    userId: '2',
    user: mockUsers[1],
    votes: [
      { id: '4', userId: '1', type: 'up', targetType: 'post', targetId: '2', createdAt: '2024-03-16T09:00:00Z' },
      { id: '5', userId: '3', type: 'up', targetType: 'post', targetId: '2', createdAt: '2024-03-16T09:30:00Z' }
    ],
    commentCount: 12,
    createdAt: '2024-03-16T08:00:00Z',
    updatedAt: '2024-03-16T08:00:00Z'
  },
  {
    id: '3',
    title: 'Open Source AI Models vs. Proprietary Solutions: A Data Scientist\'s Perspective',
    content: 'After working with both open-source models (Llama, Mistral) and proprietary solutions (GPT-4, Claude), I wanted to share my thoughts on when to use each.\n\n**Open Source Pros:**\n- Full control over the model\n- No API costs for inference\n- Customizable for specific use cases\n- Data privacy\n\n**Proprietary Pros:**\n- State-of-the-art performance\n- No infrastructure management\n- Regular updates and improvements\n- Better out-of-the-box results\n\nThe choice really depends on your specific requirements. What factors do you consider most important?',
    tags: ['open-source', 'proprietary', 'llama', 'gpt', 'comparison'],
    userId: '3',
    user: mockUsers[2],
    votes: [
      { id: '6', userId: '1', type: 'up', targetType: 'post', targetId: '3', createdAt: '2024-03-17T14:00:00Z' },
      { id: '7', userId: '2', type: 'up', targetType: 'post', targetId: '3', createdAt: '2024-03-17T14:30:00Z' },
      { id: '8', userId: '4', type: 'up', targetType: 'post', targetId: '3', createdAt: '2024-03-17T15:00:00Z' },
      { id: '9', userId: '5', type: 'down', targetType: 'post', targetId: '3', createdAt: '2024-03-17T16:00:00Z' }
    ],
    commentCount: 6,
    createdAt: '2024-03-17T13:00:00Z',
    updatedAt: '2024-03-17T13:00:00Z'
  }
];

export const mockComments: Comment[] = [
  {
    id: '1',
    postId: '1',
    content: 'Great question! I think the next big leap will be in reasoning capabilities. Current models are impressive but still struggle with complex logical reasoning.',
    userId: '2',
    user: mockUsers[1],
    votes: [
      { id: '10', userId: '1', type: 'up', targetType: 'comment', targetId: '1', createdAt: '2024-03-15T11:00:00Z' }
    ],
    createdAt: '2024-03-15T10:30:00Z',
    updatedAt: '2024-03-15T10:30:00Z'
  },
  {
    id: '2',
    postId: '1',
    content: 'I agree on reasoning, but I\'m also excited about multimodal capabilities. The ability to seamlessly process text, images, and audio will unlock so many new applications.',
    userId: '3',
    user: mockUsers[2],
    votes: [
      { id: '11', userId: '1', type: 'up', targetType: 'comment', targetId: '2', createdAt: '2024-03-15T12:00:00Z' },
      { id: '12', userId: '4', type: 'up', targetType: 'comment', targetId: '2', createdAt: '2024-03-15T13:00:00Z' }
    ],
    createdAt: '2024-03-15T11:30:00Z',
    updatedAt: '2024-03-15T11:30:00Z'
  }
];