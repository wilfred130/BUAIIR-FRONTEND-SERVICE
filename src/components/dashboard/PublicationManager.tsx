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
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Publication, PublicationFormData } from "@/models/publicationType";
import { API_BASE_URL } from "@/config/env";

interface Props {
  onUpdate: () => void;
}

export function PublicationsManager({ onUpdate }: Props) {
  const [items, setItems] = useState<Publication[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Publication | null>(null);
  const [formData, setFormData] = useState<PublicationFormData>({
    title: "",
    authors: "",
    journal: "",
    year: null,
    abstract: "",
    doi: "",
  });

  const { toast } = useToast();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    fetch(`${API_BASE_URL}/papers`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.log(`Error occured `, err));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      authors: "",
      journal: "",
      year: null,
      abstract: "",
      doi: "",
    });
    setEditingItem(null);
  };

  const handleEdit = (item: Publication) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      authors: item.authors,
      journal: item.journal || "",
      year: item.year,
      abstract: item.abstract || "",
      doi: item.doi || "",
    });
    setIsOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingItem) {
      try {
        const response = await fetch(
          `${API_BASE_URL}/papers/${editingItem.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
          }
        );
        if (!response.ok) {
          toast({
            title: "Error",
            description: `Error occured while creating publication`,
            variant: "destructive",
          });
        } else {
          toast({ title: "Success", description: "Publication updated!" });
          setIsOpen(false);
          resetForm();
          fetchItems();
          onUpdate();
        }
      } catch (error) {
        return { error: `Network error occured when updating publication` };
      }
    } else {
      try {
        const resposne = await fetch(`${API_BASE_URL}/papers`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!resposne.ok) {
          toast({
            title: "Error",
            description: `Error occured when creating publication`,
            variant: "destructive",
          });
        } else {
          toast({ title: "Success", description: "Publication created!" });
          setIsOpen(false);
          resetForm();
          fetchItems();
          onUpdate();
        }
      } catch (err) {
        return { error: `Network error occured when creating publication` };
      }
    }
  };

  const handleDelete = async (id: number) => {
    try {
      if (!confirm("Are you sure you want to delete this publication?")) return;
      const response = await fetch(`${API_BASE_URL}/papers/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        toast({
          title: "Error",
          description: `Error occured when deleting publication`,
          variant: "destructive",
        });
      } else {
        toast({ title: "Success", description: "Publication deleted!" });
        fetchItems();
        onUpdate();
      }
    } catch (err) {
      return {
        error: `Network error occured while creating publication `,
        err,
      };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Publications</h1>
          <p className="text-muted-foreground">Manage research publications</p>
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
              <Plus className="h-4 w-4 mr-2" /> Add Publication
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingItem ? "Edit Publication" : "Create Publication"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="authors">Authors *</Label>
                <Input
                  id="authors"
                  value={formData.authors}
                  onChange={(e) =>
                    setFormData({ ...formData, authors: e.target.value })
                  }
                  required
                  placeholder="John Doe, Jane Smith"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="journal">Journal</Label>
                  <Input
                    id="journal"
                    value={formData.journal}
                    onChange={(e) =>
                      setFormData({ ...formData, journal: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Year *</Label>
                  <Input
                    id="year"
                    type="number"
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        year: parseInt(e.target.value),
                      })
                    }
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="abstract">Abstract</Label>
                <Textarea
                  id="abstract"
                  value={formData.abstract}
                  onChange={(e) =>
                    setFormData({ ...formData, abstract: e.target.value })
                  }
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="doi">DOI</Label>
                  <Input
                    id="doi"
                    value={formData.doi}
                    onChange={(e) =>
                      setFormData({ ...formData, doi: e.target.value })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4"></div>
              <Button type="submit" className="w-full">
                {editingItem ? "Update Publication" : "Create Publication"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Journal</TableHead>
              <TableHead>Year</TableHead>
              {/* <TableHead>DOI</TableHead> */}
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-muted-foreground"
                >
                  No publications yet. Create your first one!
                </TableCell>
              </TableRow>
            ) : (
              items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className={` text-md px-4 py-1 `}>
                    {item.title}
                  </TableCell>
                  <TableCell
                    className={`text-md px-2 py-1 text-muted-foreground`}
                  >
                    {item.journal || " "}
                  </TableCell>
                  <TableCell
                    className={`text-md px-2 py-1 text-muted-foreground`}
                  >
                    {item.year}
                  </TableCell>
                  {/* <TableCell className={`text-xs px-2 py-1`}>
                    {item.doi}
                  </TableCell> */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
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
                        <Trash2 className="h-4 w-4" />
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
