import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Subsection } from "@/Types/blog";

interface SubsectionDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  subsection: Subsection | null;
  onSave: (data: Omit<Subsection, "id">) => void;
  mode: "add" | "edit";
}

export function SubsectionDialog({
  isOpen,
  setIsOpen,
  subsection,
  onSave,
  mode,
}: SubsectionDialogProps) {
  const [formData, setFormData] = useState({
    subtitle: subsection?.subtitle || "",
    description: subsection?.description || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.subtitle.trim()) {
      onSave(formData);
      setFormData({ subtitle: "", description: "" });
      setIsOpen(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open && subsection) {
      setFormData({
        subtitle: subsection.subtitle,
        description: subsection.description,
      });
    } else if (!open) {
      setFormData({ subtitle: "", description: "" });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">
            {mode === "edit" ? "Edit" : "Add"} Subsection
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subtitle">Subtitle</Label>
            <Input
              id="subtitle"
              value={formData.subtitle}
              onChange={(e) =>
                setFormData({ ...formData, subtitle: e.target.value })
              }
              placeholder="Enter subsection subtitle"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter subsection description..."
              rows={6}
              className="resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {mode === "edit" ? "Save Changes" : "Add Subsection"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
