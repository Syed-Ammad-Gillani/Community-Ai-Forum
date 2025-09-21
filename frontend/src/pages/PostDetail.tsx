import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Post, Comment } from '@/types';
import { mockPosts, mockComments } from '@/lib/mockData';
import VoteButtons from '@/components/VoteButtons';
import CommentList from '@/components/CommentList';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Sparkles, Calendar, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState('');
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (id) {
      const foundPost = mockPosts.find(p => p.id === id);
      setPost(foundPost || null);
      
      const postComments = mockComments.filter(c => c.postId === id);
      setComments(postComments);
    }
  }, [id]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    setIsLoading(true);
    
    // Simulate adding comment
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const comment: Comment = {
      id: Date.now().toString(),
      postId: id!,
      content: newComment,
      userId: user.id,
      user: {
        ...user,
        createdAt: new Date().toISOString() // Add missing property
      },
      votes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setComments([comment, ...comments]);
    setNewComment('');
    setIsLoading(false);
    
    toast({
      title: "Comment added!",
      description: "Your comment has been posted.",
    });
  };

  const handleSummarize = async () => {
    setIsSummarizing(true);
    
    // Simulate AI summarization
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const aiSummaries = [
      "🔍 **Key Takeaways:**\n\n• The discussion explores the evolution of large language models beyond GPT-4\n• Community emphasizes the importance of reasoning capabilities and multimodal features\n• Energy efficiency and domain-specific applications are emerging priorities\n• Participants share diverse perspectives on the future of AI development",
      "📝 **Summary:**\n\n• Post discusses best practices for AI-powered web applications\n• Key considerations include API selection, cost management, and latency optimization\n• Community shares practical experiences with different AI services\n• Emphasis on building resilient systems with fallback mechanisms",
      "💡 **Main Points:**\n\n• Comparison between open-source and proprietary AI solutions\n• Trade-offs include control vs. performance, cost vs. convenience\n• Community discusses factors for choosing the right approach\n• Practical insights from data science perspective"
    ];
    
    setSummary(aiSummaries[Math.floor(Math.random() * aiSummaries.length)]);
    setIsSummarizing(false);
    
    toast({
      title: "Summary generated!",
      description: "AI has analyzed the post and comments.",
    });
  };

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-muted-foreground">Post not found.</p>
        <Button asChild className="mt-4">
          <Link to="/feed">Back to Feed</Link>
        </Button>
      </div>
    );
  }

  const voteScore = post.votes.reduce((acc, vote) => acc + (vote.type === 'up' ? 1 : -1), 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Post Content */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <VoteButtons
              targetType="post"
              targetId={post.id}
              votes={post.votes}
              onVote={(type) => {
                // Handle vote in real app
                console.log('Vote:', type);
              }}
            />
            
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{post.user?.avatar}</span>
                  <Link
                    to={`/profile/${post.user?.username}`}
                    className="font-medium hover:text-primary transition-colors"
                  >
                    {post.user?.username}
                  </Link>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>{post.user?.score} points</span>
                </div>
              </div>

              <div className="prose prose-sm max-w-none mb-4">
                <div className="whitespace-pre-wrap text-foreground">
                  {post.content}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    #{tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  {comments.length} comments • {voteScore} points
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSummarize}
                  disabled={isSummarizing}
                  className="flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSummarizing ? 'Analyzing...' : 'Summarize with AI'}</span>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Summary */}
      {summary && (
        <Card className="border-accent bg-gradient-to-r from-accent/10 to-primary/10">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">AI Summary</h3>
                <div className="prose prose-sm text-foreground whitespace-pre-wrap">
                  {summary}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Comment Form */}
      {user && (
        <Card className="shadow-card">
          <CardContent className="p-4">
            <form onSubmit={handleAddComment} className="space-y-4">
              <Textarea
                placeholder="Share your thoughts..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end">
                <Button type="submit" disabled={isLoading || !newComment.trim()}>
                  {isLoading ? 'Posting...' : 'Post Comment'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Comments */}
      <CommentList comments={comments} />
    </div>
  );
};

export default PostDetail;