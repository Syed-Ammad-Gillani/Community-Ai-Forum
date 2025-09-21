import { useState } from 'react';
import { Vote } from '@/types';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VoteButtonsProps {
  targetType: 'post' | 'comment';
  targetId: string;
  votes: Vote[];
  onVote: (type: 'up' | 'down') => void;
}

const VoteButtons = ({ targetType, targetId, votes, onVote }: VoteButtonsProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isVoting, setIsVoting] = useState(false);

  const voteScore = votes.reduce((acc, vote) => acc + (vote.type === 'up' ? 1 : -1), 0);
  const userVote = user ? votes.find(vote => vote.userId === user.id) : null;

  const handleVote = async (type: 'up' | 'down') => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to vote",
        variant: "destructive",
      });
      return;
    }

    if (isVoting) return;

    setIsVoting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    
    onVote(type);
    setIsVoting(false);

    toast({
      title: userVote?.type === type ? "Vote removed" : `${type === 'up' ? 'Upvoted' : 'Downvoted'}!`,
      description: `Your ${type}vote has been recorded.`,
    });
  };

  return (
    <div className="flex flex-col items-center space-y-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('up')}
        disabled={isVoting}
        className={`w-8 h-8 p-0 hover:bg-success/10 ${
          userVote?.type === 'up' 
            ? 'text-success bg-success/10' 
            : 'text-muted-foreground hover:text-success'
        }`}
      >
        <ChevronUp className="w-4 h-4" />
      </Button>
      
      <span className={`font-semibold text-sm min-w-[2rem] text-center ${
        voteScore > 0 
          ? 'text-success' 
          : voteScore < 0 
            ? 'text-destructive' 
            : 'text-muted-foreground'
      }`}>
        {voteScore}
      </span>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleVote('down')}
        disabled={isVoting}
        className={`w-8 h-8 p-0 hover:bg-destructive/10 ${
          userVote?.type === 'down' 
            ? 'text-destructive bg-destructive/10' 
            : 'text-muted-foreground hover:text-destructive'
        }`}
      >
        <ChevronDown className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default VoteButtons;