import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { NewsItem } from "@/models/newsType";
import { API_BASE_URL } from "@/config/env";
import { NewsSection } from "@/models/newsType";
import { NewsPostDialog } from "./utils/NewsPostDialog";
import { NewsPostTable } from "./utils/NewsPostDialogue";

interface Props {
  onUpdate: () => void;
}

const emptyFormData = {
  title: "",
  category: "",
  date: "",
  excerpt: "",
  image: "",
};

export function NewsManager({ onUpdate }: Props) {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<NewsItem>(null);
  const [formData, setFormData] = useState(emptyFormData);

  const { toast } = useToast();
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    fetch(`${API_BASE_URL}/news`)
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.log(`Error occured while fetching data`));
  };

  const handleEdit = (item: NewsItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      excerpt: item.excerpt || "",
      image: item.image || "",
      category: item.category || "",
      date: item.date || "",
    });
    setIsOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      category: "",
      date: "",
      excerpt: "",
      image: "",
    });
    setEditingItem(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingItem) {
      try {
        const response = await fetch(`${API_BASE_URL}/news/${editingItem.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          toast({
            title: "Error",
            description: `Error occurred while editing news article`,
            variant: "destructive",
          });
        } else {
          toast({ title: "Success", description: "News updated" });
          setIsOpen(false);
          resetForm();
          fetchItems();
          onUpdate();
        }
      } catch (err) {
        return { error: `Network error occured`, err };
      }
    } else {
      try {
        const response = await fetch(`${API_BASE_URL}/news`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          toast({
            title: "Error",
            description: `Error occured while creating article`,
            variant: "destructive",
          });
        } else {
          toast({ title: "Success", description: "News created!" });
          setIsOpen(false);
          resetForm();
          fetchItems();
          onUpdate();
        }
      } catch (err) {
        return { error: `Network error occured while creating article `, err };
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm(`Are you sure you want to delete this news item?`)) return;
    try {
      const response = await fetch(`${API_BASE_URL}/news/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });
      if (!response.ok) {
        toast({
          title: "Error",
          description: `Error occured while deleting news article`,
          variant: "destructive",
        });
      } else {
        toast({ title: "Success", description: "News deleted!" });
        fetchItems();
        onUpdate();
      }
    } catch (err) {
      return {
        error: `Network error occured while deleting news article `,
        err,
      };
    }
  };

  /*Handling subsections */
  const handleAddSubsection = async (
    itemId: number,
    data: Omit<NewsSection, "id">
  ) => {
    const response = await fetch(`${API_BASE_URL}/news-sections/${itemId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error while adding subsection",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Subsection added successfully",
      });
      fetchItems();
      onUpdate();
    }
  };
  const handleUpdateSubsection = async (
    itemId: number,
    sectionId: number,
    data: Partial<NewsSection>
  ) => {
    const response = await fetch(`${API_BASE_URL}/news-sections/${sectionId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error while updating subsection",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Subsection updated successfully",
      });
      fetchItems();
      onUpdate();
    }
  };

  const handleDeleteSubsection = async (itemId: number, sectionId: number) => {
    if (!confirm("Are you sure you want to delete this subsection?")) return;
    const response = await fetch(`${API_BASE_URL}/news-sections/${sectionId}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    if (!response.ok) {
      toast({
        title: "Error",
        description: "Error while deleting subsection",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Subsection deleted successfully",
      });
      fetchItems();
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
                News Posts
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage your news content and subsections
              </p>
            </div>
            <NewsPostDialog
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              editingPost={editingItem}
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              resetForm={resetForm}
            />
            {/* <BlogPostDialog
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              editingPost={editingItem}
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              resetForm={resetForm}
            /> */}
          </div>
        </header>

        <NewsPostTable
          posts={items}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddSubsection={handleAddSubsection}
          onUpdateSubsection={handleUpdateSubsection}
          onDeleteSubsection={handleDeleteSubsection}
        />

        {/* <BlogPostTable
          posts={items}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddSubsection={handleAddSubsection}
          onUpdateSubsection={handleUpdateSubsection}
          onDeleteSubsection={handleDeleteSubsection}
        /> */}
      </div>
    </div>
  );

  // return (
  //   <div className="space-y-6">
  //     <div className="flex items-center justify-between">
  //       <div>
  //         <h2 className="font-display text-2xl font-bold text-foreground">
  //           News
  //         </h2>
  //         <p className="text-muted-foreground text-sm">
  //           Manage your news articles here.
  //         </p>
  //       </div>
  //       <Dialog
  //         open={isOpen}
  //         onOpenChange={(open) => {
  //           setIsOpen(open);
  //           if (!open) resetForm();
  //         }}
  //       >
  //         <DialogTrigger asChild>
  //           <Button>
  //             <Plus className="mr-2 h-4 w-4" />
  //             Add an Article
  //           </Button>
  //         </DialogTrigger>
  //         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
  //           <DialogHeader>
  //             <DialogTitle>{editingItem ? "Edit" : "Add"} Project</DialogTitle>
  //           </DialogHeader>
  //           <form onSubmit={handleSubmit} className="space-y-4">
  //             <div className="grid grid-cols-2 gap-4">
  //               <div className="space-y-2">
  //                 <Label htmlFor="title">Title</Label>
  //                 <Input
  //                   id="title"
  //                   value={formData.title}
  //                   onChange={(e) =>
  //                     setFormData({ ...formData, title: e.target.value })
  //                   }
  //                   required
  //                 />
  //               </div>
  //             </div>

  //             <div className="space-y-2">
  //               <Label htmlFor="full_description">Excerpt</Label>
  //               <Textarea
  //                 id="excerpt"
  //                 value={formData.excerpt}
  //                 onChange={(e) =>
  //                   setFormData({
  //                     ...formData,
  //                     excerpt: e.target.value,
  //                   })
  //                 }
  //                 rows={4}
  //               />
  //             </div>

  //             <div className="grid grid-cols-2 gap-4">
  //               <div className="space-y-2">
  //                 <Label htmlFor="title">Category</Label>
  //                 <Input
  //                   id="category"
  //                   value={formData.category}
  //                   onChange={(e) =>
  //                     setFormData({ ...formData, category: e.target.value })
  //                   }
  //                 />
  //               </div>
  //             </div>

  //             {/* <div className="grid grid-cols-2 gap-4">
  //               <div className="space-y-2">
  //                 <Label htmlFor="title">Author</Label>
  //                 <Input
  //                   id="author"
  //                   value={formData.author}
  //                   onChange={(e) =>
  //                     setFormData({ ...formData, author: e.target.value })
  //                   }
  //                   required
  //                 />
  //               </div>
  //             </div> */}

  //             <div className="space-y-2">
  //               <Label htmlFor="image_url">Image URL</Label>
  //               <Input
  //                 id="image_url"
  //                 value={formData.image}
  //                 onChange={(e) =>
  //                   setFormData({ ...formData, image: e.target.value })
  //                 }
  //                 placeholder="https://..."
  //               />
  //             </div>
  //             <div className="grid grid-cols-2 gap-4"></div>
  //             <div className="flex justify-end gap-2 pt-4">
  //               <Button
  //                 type="button"
  //                 variant="outline"
  //                 onClick={() => {
  //                   setIsOpen(false);
  //                   resetForm();
  //                 }}
  //               >
  //                 Cancel
  //               </Button>
  //               <Button type="submit">
  //                 {editingItem ? "Update" : "Add"} Project
  //               </Button>
  //             </div>
  //           </form>
  //         </DialogContent>
  //       </Dialog>
  //     </div>

  //     <div className="border border-border rounded-lg overflow-hidden">
  //       <Table>
  //         <TableHeader>
  //           <TableRow>
  //             <TableHead>Project</TableHead>
  //             <TableHead>Category</TableHead>
  //             <TableHead className="text-right">Actions</TableHead>
  //           </TableRow>
  //         </TableHeader>
  //         <TableBody>
  //           {items.length === 0 ? (
  //             <TableRow>
  //               <TableCell
  //                 colSpan={5}
  //                 className="text-center py-8 text-muted-foreground"
  //               >
  //                 <FolderOpen className="h-8 w-8 mx-auto mb-2 opacity-50" />
  //                 No articles yet. Add your first one!
  //               </TableCell>
  //             </TableRow>
  //           ) : (
  //             items.map((item) => (
  //               <TableRow key={item.id}>
  //                 <TableCell>
  //                   <div className="flex items-center gap-3">
  //                     {item.image && (
  //                       <img
  //                         src={item.image}
  //                         alt={item.title}
  //                         className="w-12 h-12 rounded-full object-cover"
  //                       />
  //                     )}
  //                     <div>
  //                       <div className="font-sm text-foreground">
  //                         {item.title}
  //                       </div>
  //                       <div className="text-xs text-muted-foreground line-clamp-1">
  //                         {item.excerpt}
  //                       </div>
  //                     </div>
  //                   </div>
  //                 </TableCell>

  //                 <TableCell className={`text-xs px-2 py-1`}>
  //                   {item.category}
  //                 </TableCell>

  //                 <TableCell className="text-right">
  //                   <div className="flex justify-end gap-2">
  //                     <Button
  //                       variant="ghost"
  //                       size="icon"
  //                       onClick={() => handleEdit(item)}
  //                     >
  //                       <Pencil className="h-4 w-4" />
  //                     </Button>
  //                     <Button
  //                       variant="ghost"
  //                       size="icon"
  //                       onClick={() => handleDelete(item.id)}
  //                     >
  //                       <Trash2 className="h-4 w-4 text-destructive" />
  //                     </Button>
  //                   </div>
  //                 </TableCell>
  //               </TableRow>
  //             ))
  //           )}
  //         </TableBody>
  //       </Table>
  //     </div>
  //   </div>
  // );
}
