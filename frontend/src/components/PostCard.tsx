import { Link } from 'react-router-dom';
import { Post } from '@/types';
import VoteButtons from './VoteButtons';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MessageCircle, User } from 'lucide-react';

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  const voteScore = post.votes.reduce((acc, vote) => acc + (vote.type === 'up' ? 1 : -1), 0);

  return (
    <Card className="shadow-card hover:shadow-hover transition-shadow">
      <CardContent className="p-4">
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
            <Link to={`/posts/${post.id}`}>
              <h2 className="text-lg md:text-xl font-semibold text-foreground hover:text-primary transition-colors mb-2 line-clamp-2">
                {post.title}
              </h2>
            </Link>
            
            <p className="text-muted-foreground text-sm mb-3 line-clamp-3">
              {post.content.substring(0, 200)}...
            </p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {post.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
              {post.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{post.tags.length - 3} more
                </Badge>
              )}
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-2">
                <span className="text-sm">{post.user?.avatar}</span>
                <Link
                  to={`/profile/${post.user?.username}`}
                  className="font-medium hover:text-primary transition-colors"
                >
                  {post.user?.username}
                </Link>
              </div>
              
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <MessageCircle className="w-3 h-3" />
                <span>{post.commentCount} comments</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <User className="w-3 h-3" />
                <span>{post.user?.score} points</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;