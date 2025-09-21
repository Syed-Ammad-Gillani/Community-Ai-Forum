import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { Sparkles, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  if (!user) {
    navigate('/auth/login');
    return null;
  }

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim()) && tags.length < 5) {
        setTags([...tags, tagInput.trim()]);
        setTagInput('');
      }
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const generateDraft = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const aiSuggestions = [
      {
        title: "The Evolution of Neural Network Architectures in 2024",
        content: "The field of neural networks has seen remarkable advances this year, with new architectures emerging that challenge traditional approaches...\n\nKey developments include:\n\n1. **Attention mechanisms** - More efficient and scalable\n2. **Hybrid models** - Combining different architectural paradigms\n3. **Sparse networks** - Reducing computational overhead\n\nWhat are your thoughts on these developments? How do you see them impacting real-world applications?"
      },
      {
        title: "Building Ethical AI: Challenges and Solutions",
        content: "As AI systems become more prevalent, ensuring they operate ethically becomes crucial...\n\nMain challenges:\n- Bias in training data\n- Lack of transparency\n- Accountability issues\n\nPotential solutions:\n- Diverse development teams\n- Regular bias audits\n- Clear governance frameworks\n\nWhat strategies has your organization implemented?"
      }
    ];

    const suggestion = aiSuggestions[Math.floor(Math.random() * aiSuggestions.length)];
    setTitle(suggestion.title);
    setContent(suggestion.content);
    setIsGenerating(false);
    
    toast({
      title: "AI Draft Generated!",
      description: "Feel free to edit and customize the content.",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      toast({
        title: "Error",
        description: "Please fill in both title and content",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate post creation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Post created!",
      description: "Your post has been published successfully.",
    });
    
    navigate('/feed');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Create New Post
            <Button
              variant="outline"
              size="sm"
              onClick={generateDraft}
              disabled={isGenerating}
              className="flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isGenerating ? 'Generating...' : 'AI Draft'}</span>
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                placeholder="What's your post about?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                placeholder="Share your thoughts, insights, or questions..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                placeholder="Press Enter to add tags (max 5)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                      {tag}
                      <X
                        className="w-3 h-3 cursor-pointer hover:text-destructive"
                        onClick={() => removeTag(tag)}
                      />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <Button type="button" variant="outline" onClick={() => navigate('/feed')}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Publishing...' : 'Publish Post'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreatePost;