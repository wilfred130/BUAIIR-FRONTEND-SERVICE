import { useState, useEffect } from "react";
import { BlogPostTable } from "@/components/dashboard/utils/BlogPostTable";
import { BlogPostDialog } from "@/components/dashboard/utils/BlogPostDialog";
import { BlogPost, Subsection } from "@/Types/blog";
import { useToast } from "@/hooks/use-toast";
import { API_BASE_URL } from "@/config/env";

interface Props {
  onUpdate: () => void;
}

const emptyFormData = {
  title: "",
  excerpt: "",
  author: "",
  authorBio: "",
  date: "",
  readTime: "",
  category: "",
  imageUrl: "",
};

export function BlogManager({ onUpdate }: Props) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [formData, setFormData] = useState(emptyFormData);

  const resetForm = () => {
    setFormData(emptyFormData);
    setEditingPost(null);
  };

  const { toast } = useToast();
  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    fetch(`${API_BASE_URL}/blog`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(`Error occured will fetching posts`, err));
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      authorBio: post.authorBio,
      date: post.date,
      category: post.category,
      imageUrl: post.imageUrl,
      readTime: post.readTime,
    });
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingPost) {
      try {
        const response = await fetch(`${API_BASE_URL}/blog/${editingPost.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData }),
        });

        if (!response.ok) {
          toast({
            title: "Error",
            description: "Error occured while updating",
            variant: "destructive",
          });
        } else {
          toast({ title: "Success", description: "Blog post updated" });
          setIsOpen(false);
          resetForm();
          fetchPosts();
          onUpdate();
        }
      } catch (error) {
        return { error: "Network error occured while fetching data" };
      }
    } else {
      const response = await fetch(`${API_BASE_URL}/blog`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData }),
      });

      if (!response.ok) {
        toast({
          title: "Error",
          description: "Error while creating post",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Blog post created successfully",
        });
        setIsOpen(false);
        resetForm();
        fetchPosts();
        onUpdate();
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      const response = await fetch(`${API_BASE_URL}/blog/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        toast({
          title: "Error",
          description: "Error occured while deleting post",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Blog post deleted successfully",
          variant: "destructive",
        });
        fetchPosts();
        onUpdate();
      }
    } catch (err) {
      return { error: `Network Error occured while deleting blog post` };
    }
  };

  /* Handling subsections */
  const handleAddSubsection = async (
    postId: number,
    data: Omit<Subsection, "id">
  ) => {
    const response = await fetch(`${API_BASE_URL}/blog-section/${postId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error occured while adding subsection",
        variant: "destructive",
      });
    } else {
      toast({ title: "Success", description: "Subsection added" });
      fetchPosts();
      onUpdate();
    }
  };

  const handleUpdateSubsection = async (
    postId: number,
    subsectionId: number,
    data: Partial<Subsection>
  ) => {
    const response = await fetch(
      `${API_BASE_URL}//blog-section/${subsectionId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error occured while updating subsection",
        variant: "destructive",
      });
    } else {
      toast({ title: "Success", description: "Subsection updated" });
      fetchPosts();
      onUpdate();
    }
  };

  const handleDeleteSubsection = async (
    postId: number,
    subsectionId: number
  ) => {
    if (!confirm("Are you sure you want to delete this subsection?")) return;
    const response = await fetch(
      `${API_BASE_URL}/blog-section/${subsectionId}`,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      }
    );

    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error occured while deleting subsection",
        variant: "destructive",
      });
    } else {
      toast({ title: "Success", description: "Subsection deleted" });
      fetchPosts();
      onUpdate();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-5xl py-10">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">
                Blog Posts
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage your blog content and subsections
              </p>
            </div>
            <BlogPostDialog
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              editingPost={editingPost}
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              resetForm={resetForm}
            />
          </div>
        </header>

        <BlogPostTable
          posts={posts}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddSubsection={handleAddSubsection}
          onUpdateSubsection={handleUpdateSubsection}
          onDeleteSubsection={handleDeleteSubsection}
        />
      </div>
    </div>
  );
}
