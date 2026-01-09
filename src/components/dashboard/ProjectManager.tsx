import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Pencil, Trash2, FolderOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Project, ProjectFormData } from "@/models/projectTypes";
import { API_BASE_URL } from "@/config/env";

interface Props {
  onUpdate: () => void;
}

const iconOptions = [
  "Leaf",
  "Brain",
  "Satellite",
  "Droplets",
  "Microscope",
  "Dna",
  "FlaskConical",
  "Sprout",
  "CloudRain",
  "Sun",
  "Wind",
  "Zap",
];

export function ProjectsManager({ onUpdate }: Props) {
  const [items, setItems] = useState<Project[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Project | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState<ProjectFormData>({
    title: "",
    excerpt: "",
    category: "",
    description: "",
    readtime: "",
    author: "",
    imageUrl: "",
  });

  const fetchItems = async () => {
    fetch(`${API_BASE_URL}/projects`)
      .then((response) => response.json())
      .then((data) => setItems(data))
      .catch((err) => {
        toast({
          title: "Fetching Failed",
          description: `Could not fetch projects ${err.message}`,
          variant: "destructive",
        });
      });
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const resetForm = () => {
    setFormData({
      title: "",
      excerpt: "",
      category: "",
      description: "",
      readtime: "",
      author: "",
      imageUrl: "",
    });
    setEditingItem(null);
  };

  const handleEdit = (item: Project) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      excerpt: item.excerpt || "",
      category: item.category || "",
      description: item.description || "",
      readtime: item.readtime || "",
      author: item.author || "",
      imageUrl: item.imageUrl || "",
    });
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingItem) {
      try {
        const response = await fetch(
          `${API_BASE_URL}/projects/${editingItem.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );

        if (!response.ok) {
          toast({
            title: "Update Failed",
            description: "Error occurred while updating the project.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Success",
            description: "Project updated successfully",
          });
          fetchItems();
          onUpdate();
          setIsOpen(false);
          resetForm();
        }
      } catch (error) {
        toast({
          title: "Update Failed",
          description: `Network error occurred while updating the project. ${error}`,
          variant: "destructive",
        });
      }
    } else {
      try {
        const response = await fetch(`${API_BASE_URL}/projects`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          toast({
            title: "Creation Failed",
            description: "Error occurred while creating the project.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Success",
            description: "Project created successfully",
          });
          fetchItems();
          onUpdate();
          setIsOpen(false);
          resetForm();
        }
      } catch (error) {
        toast({
          title: "Creation Failed",
          description: `Network error occurred while creating the project. ${error}`,
          variant: "destructive",
        });
      }
    }
  };
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        toast({
          title: "Deleting Failed",
          description: "Error occured while deleting",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Project deleted",
          description: "Project deleted successfully",
        });
        fetchItems();
        onUpdate();
      }
    } catch (error) {
      toast({
        title: "Deleting Failed",
        description: `Network error occured while deleting. ${error}`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Projects
          </h2>
          <p className="text-muted-foreground text-sm">
            Manage research projects
          </p>
        </div>
        <Dialog
          open={isOpen}
          onOpenChange={(open) => {
            setIsOpen(open);
            if (!open) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? "Edit" : "Add"} Project</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="full_description">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      excerpt: e.target.value,
                    })
                  }
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="full_description"> Description</Label>
                <Textarea
                  id="full_description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Category</Label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* <div className="space-y-2">
                  <Label htmlFor="icon">Icon</Label>
                  <Select
                    value={formData.icon}
                    onValueChange={(value) =>
                      setFormData({ ...formData, icon: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select icon" />
                    </SelectTrigger>
                    <SelectContent>
                      {iconOptions.map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          {icon}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div> */}
                {/* <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                    </SelectContent>
                  </Select>
                </div> */}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Author</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input
                  id="image_url"
                  value={formData.imageUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, imageUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* <div className="space-y-2">
                  <Label htmlFor="display_order">Display Order</Label>
                  <Input
                    id="display_order"
                    type="number"
                    value={formData.display_order}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        display_order: parseInt(e.target.value) || 0,
                      })
                    }
                  />
                </div> */}
                {/* <div className="flex items-center space-x-2 pt-6">
                  <Checkbox
                    id="published"
                    checked={formData.published}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        published: checked as boolean,
                      })
                    }
                  />
                  <Label htmlFor="published">Published</Label>
                </div> */}
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  {editingItem ? "Update" : "Add"} Project
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">Author</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="text-center py-8 text-muted-foreground"
                >
                  <FolderOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  No projects yet. Add your first one!
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {item.imageUrl && (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="font-medium text-foreground">
                          {item.title}
                        </div>
                        <div className="text-sm text-muted-foreground line-clamp-1">
                          {item.excerpt}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  {/* <TableCell>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        statusConfig[item.status || "active"]?.className || ""
                      }`}
                    >
                      {statusConfig[item.status || "active"]?.label ||
                        item.status}
                    </span>
                  </TableCell> */}
                  {/* <TableCell className="hidden md:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {item.tags?.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 bg-muted text-muted-foreground rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {(item.tags?.length || 0) > 2 && (
                        <span className="text-xs text-muted-foreground">
                          +{(item.tags?.length || 0) - 2}
                        </span>
                      )}
                    </div>
                  </TableCell> */}

                  <TableCell
                    className={`text-sm px-2 py-1 text-muted-foreground`}
                  >
                    {item.category}
                  </TableCell>
                  <TableCell
                    className={`text-sm px-2 py-1 text-muted-foreground`}
                  >
                    {item.author}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(item)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
