import { Link } from 'react-router-dom';
import { Comment } from '@/types';
import VoteButtons from './VoteButtons';
import { Calendar, User } from 'lucide-react';

interface CommentItemProps {
  comment: Comment;
}

const CommentItem = ({ comment }: CommentItemProps) => {
  const voteScore = comment.votes.reduce((acc, vote) => acc + (vote.type === 'up' ? 1 : -1), 0);

  return (
    <div className="p-4 hover:bg-card-hover transition-colors">
      <div className="flex items-start space-x-4">
        <VoteButtons
          targetType="comment"
          targetId={comment.id}
          votes={comment.votes}
          onVote={(type) => {
            // Handle vote in real app
            console.log('Comment vote:', type);
          }}
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm">{comment.user?.avatar}</span>
              <Link
                to={`/profile/${comment.user?.username}`}
                className="font-medium hover:text-primary transition-colors"
              >
                {comment.user?.username}
              </Link>
            </div>
            
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>{comment.user?.score} points</span>
            </div>
          </div>
          
          <div className="prose prose-sm max-w-none">
            <p className="text-foreground whitespace-pre-wrap">
              {comment.content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentItem;