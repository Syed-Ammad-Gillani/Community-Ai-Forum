import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Post } from '@/types';
import { mockPosts } from '@/lib/mockData';
import PostCard from '@/components/PostCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Feed = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    // Simulate loading posts
    setPosts(mockPosts);
    setFilteredPosts(mockPosts);
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = posts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredPosts(filtered);
    } else {
      setFilteredPosts(posts);
    }
  }, [searchTerm, posts]);

  const getVoteScore = (post: Post) => {
    return post.votes.reduce((acc, vote) => {
      return acc + (vote.type === 'up' ? 1 : -1);
    }, 0);
  };

  const sortedPosts = [...filteredPosts].sort((a, b) => getVoteScore(b) - getVoteScore(a));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-hero rounded-lg p-8 text-white text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Welcome to Community AI Forum
        </h1>
        <p className="text-lg opacity-90 mb-6">
          Discuss AI, share insights, and learn from the community
        </p>
        {user ? (
          <Button asChild variant="secondary" size="lg">
            <Link to="/create">Share Your Ideas</Link>
          </Button>
        ) : (
          <Button asChild variant="secondary" size="lg">
            <Link to="/auth/register">Join the Community</Link>
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search posts, tags, or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <TrendingUp className="w-4 h-4" />
          <span>Sorted by popularity</span>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {sortedPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {searchTerm ? 'No posts found matching your search.' : 'No posts yet.'}
            </p>
          </div>
        ) : (
          sortedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;