import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { User, Post } from '@/types';
import { mockUsers, mockPosts } from '@/lib/mockData';
import PostCard from '@/components/PostCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, Trophy, Edit } from 'lucide-react';

const Profile = () => {
  const { username } = useParams();
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const { user: currentUser } = useAuth();

  useEffect(() => {
   
    if (username) {
      const foundUser = mockUsers.find(u => u.username === username);
      setProfileUser(foundUser || null);
      
      if (foundUser) {
        const posts = mockPosts.filter(p => p.userId === foundUser.id);
        setUserPosts(posts);
      }
    }
  }, [username]);

  if (!profileUser) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-muted-foreground">User not found.</p>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profileUser.id;
  const totalVotes = userPosts.reduce((acc, post) => {
    return acc + post.votes.reduce((voteAcc, vote) => {
      return voteAcc + (vote.type === 'up' ? 1 : -1);
    }, 0);
  }, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <Card className="shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-3xl">
              {profileUser.avatar}
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    {profileUser.username}
                  </h1>
                  <p className="text-muted-foreground">{profileUser.email}</p>
                </div>
                
                {isOwnProfile && (
                  <Button variant="outline" size="sm" className="mt-2 md:mt-0">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>
              
              {profileUser.bio && (
                <p className="text-foreground mb-4">{profileUser.bio}</p>
              )}
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-warning" />
                  <span className="font-medium">{profileUser.score} reputation</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined {new Date(profileUser.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Posts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {userPosts.length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Votes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {totalVotes}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Reputation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {profileUser.score}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Content */}
      <Tabs defaultValue="posts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="posts">Posts ({userPosts.length})</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        
        <TabsContent value="posts" className="space-y-4">
          {userPosts.length === 0 ? (
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground">
                  {isOwnProfile ? "You haven't posted anything yet." : "This user hasn't posted anything yet."}
                </p>
              </CardContent>
            </Card>
          ) : (
            userPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          )}
        </TabsContent>
        
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <Badge variant="secondary">Vote</Badge>
                  <span className="text-muted-foreground">
                    Upvoted "The Future of Large Language Models"
                  </span>
                  <span className="text-xs text-muted-foreground">2 hours ago</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Badge variant="secondary">Comment</Badge>
                  <span className="text-muted-foreground">
                    Commented on "Building AI-Powered Web Applications"
                  </span>
                  <span className="text-xs text-muted-foreground">1 day ago</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <Badge variant="secondary">Post</Badge>
                  <span className="text-muted-foreground">
                    Created a new post
                  </span>
                  <span className="text-xs text-muted-foreground">3 days ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;


