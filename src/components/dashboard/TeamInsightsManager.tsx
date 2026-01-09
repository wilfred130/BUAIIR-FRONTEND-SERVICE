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
import { Plus, Pencil, Trash2, Quote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { TeamInsight, TeamInsightFormData } from "@/models/TeamInsightType";
import { API_BASE_URL } from "@/config/env";

interface Props {
  onUpdate: () => void;
}

export function TeamInsightsManager({ onUpdate }: Props) {
  const [items, setItems] = useState<TeamInsight[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TeamInsight | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState<TeamInsightFormData>({
    quote: "",
    name: "",
    role: "",
    image: "",
    topic: "",
  });

  const fetchItems = async () => {
    fetch(`${API_BASE_URL}/team-insights`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) =>
        toast({
          title: "Error",
          description: `Error fetching team insights ${err}`,
          variant: "destructive",
        })
      );
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const resetForm = () => {
    setFormData({
      quote: "",
      name: "",
      role: "",
      image: "",
      topic: "",
    });
    setEditingItem(null);
  };

  const handleEdit = (item: TeamInsight) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      role: item.role,
      quote: item.quote,
      topic: item.topic,
      image: item.image,
    });
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingItem) {
        const response = await fetch(
          `${API_BASE_URL}/team-insights/${editingItem.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );

        if (!response.ok) {
          toast({
            title: "Update Failed",
            description: `Error while updating team insight`,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Success",
            description: "Insight updated successfully",
          });
          fetchItems();
          onUpdate();
          setIsOpen(false);
          resetForm();
        }
      } else {
        const response = await fetch(`${API_BASE_URL}/team-insights`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          toast({
            title: `Saving Failed`,
            description: `Error occured while saving insight`,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Success",
            description: "Insight saved successfully",
          });
        }
        fetchItems();
        onUpdate();
        setIsOpen(false);
        resetForm();
      }
    } catch (err) {
      console.log(`Network error occured while inserting or deleting ${err}`);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this insight?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/team-insights/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        toast({
          title: "Deleting failed",
          description: `Error occured while deleteing`,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Deleting Successful",
          description: `Insight deleted successfully`,
        });
        fetchItems();
        onUpdate();
      }
    } catch (err) {
      toast({
        title: "Network Error",
        description: `Network error occured while deleting`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Team Insights
          </h2>
          <p className="text-muted-foreground text-sm">
            Manage featured quotes from team members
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
              <Plus className="h-4 w-4 mr-2" />
              Add Insight
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? "Edit" : "Add"} Team Insight
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="topic">Topic</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData({ ...formData, topic: e.target.value })
                  }
                  placeholder="e.g., Neural Architecture, AI Safety"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quote">Quote</Label>
                <Textarea
                  id="quote"
                  value={formData.quote}
                  onChange={(e) =>
                    setFormData({ ...formData, quote: e.target.value })
                  }
                  rows={4}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url">Image URL</Label>
                <Input
                  id="image_url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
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
                  {editingItem ? "Update" : "Add"} Insight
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
              <TableHead>Person</TableHead>
              <TableHead>Topic</TableHead>
              <TableHead className="hidden md:table-cell">Quote</TableHead>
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
                  <Quote className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  No team insights yet. Add your first one!
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="font-sm text-foreground">
                          {item.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {item.role}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {item.topic}
                    </span>
                  </TableCell>
                  <TableCell className="hidden md:table-cell max-w-md">
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      "{item.quote}"
                    </p>
                  </TableCell>
                  {/* <TableCell>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        item.published
                          ? "bg-green-500/10 text-green-600"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.published ? "Published" : "Draft"}
                    </span>
                  </TableCell> */}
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
