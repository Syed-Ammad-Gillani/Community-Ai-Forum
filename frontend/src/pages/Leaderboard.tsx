import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User } from '@/types';
import { mockUsers } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

const Leaderboard = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Sort users by score in descending order
    const sortedUsers = [...mockUsers].sort((a, b) => b.score - a.score);
    setUsers(sortedUsers);
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-muted-foreground font-bold">#{rank}</span>;
    }
  };

  const getRankBadgeVariant = (rank: number) => {
    switch (rank) {
      case 1:
        return "default";
      case 2:
        return "secondary";
      case 3:
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Community Leaderboard
        </h1>
        <p className="text-muted-foreground">
          Top contributors ranked by reputation score
        </p>
      </div>

      {/* Top 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {users.slice(0, 3).map((user, index) => {
          const rank = index + 1;
          return (
            <Card key={user.id} className={`shadow-card ${rank === 1 ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader className="text-center pb-3">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-2xl mb-2">
                  {user.avatar}
                </div>
                <div className="flex items-center justify-center space-x-2">
                  {getRankIcon(rank)}
                  <Badge variant={getRankBadgeVariant(rank)}>
                    Rank #{rank}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="text-center">
                <Link
                  to={`/profile/${user.username}`}
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {user.username}
                </Link>
                <div className="text-2xl font-bold text-primary mt-2">
                  {user.score}
                </div>
                <div className="text-sm text-muted-foreground">
                  reputation points
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Full Leaderboard */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5" />
            <span>Full Rankings</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {users.map((user, index) => {
              const rank = index + 1;
              return (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-card-hover hover:bg-muted transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8">
                      {getRankIcon(rank)}
                    </div>
                    
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-lg">
                      {user.avatar}
                    </div>
                    
                    <div>
                      <Link
                        to={`/profile/${user.username}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {user.username}
                      </Link>
                      {user.bio && (
                        <p className="text-sm text-muted-foreground truncate max-w-md">
                          {user.bio}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold text-foreground">
                      {user.score}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      points
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">
              {users.length}
            </div>
            <div className="text-sm text-muted-foreground">
              Total Contributors
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">
              {users.reduce((sum, user) => sum + user.score, 0)}
            </div>
            <div className="text-sm text-muted-foreground">
              Total Points
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-foreground">
              {Math.round(users.reduce((sum, user) => sum + user.score, 0) / users.length)}
            </div>
            <div className="text-sm text-muted-foreground">
              Average Score
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Leaderboard;