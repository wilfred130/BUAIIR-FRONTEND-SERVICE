import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SubsectionRow } from "./SubsectionRow";
import { SubsectionDialog } from "./SubsectionDialog";
import { Subsection } from "@/Types/blog";

interface ExpandableSubsectionsProps {
  subsections: Subsection[];
  onAdd: (data: Omit<Subsection, "id">) => void;
  onUpdate: (id: number, data: Partial<Subsection>) => void;
  onDelete: (id: number) => void;
}

export function ExpandableSubsections({
  subsections,
  onAdd,
  onUpdate,
  onDelete,
}: ExpandableSubsectionsProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingSubsection, setEditingSubsection] = useState<Subsection | null>(
    null
  );

  const handleEdit = (subsection: Subsection) => {
    setEditingSubsection(subsection);
  };

  const handleSaveEdit = (data: Omit<Subsection, "id">) => {
    if (editingSubsection) {
      onUpdate(editingSubsection.id, data);
      setEditingSubsection(null);
    }
  };

  return (
    <div className="bg-subsection border-t border-subsection-border animate-slide-down">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-display font-semibold text-foreground">
            Subsections ({subsections.length})
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddDialogOpen(true)}
            className="h-7 text-xs"
          >
            <Plus className="h-3 w-3 mr-1" />
            Add Subsection
          </Button>
        </div>

        <div className="border border-border rounded-lg overflow-hidden bg-card">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead className="w-[30%]">Subtitle</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-24 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subsections.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="text-center py-6 text-muted-foreground text-sm"
                  >
                    No subsections yet. Add one to get started.
                  </TableCell>
                </TableRow>
              ) : (
                subsections.map((sub) => (
                  <SubsectionRow
                    key={sub.id}
                    subsection={sub}
                    onEdit={handleEdit}
                    onDelete={onDelete}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Dialog */}
      <SubsectionDialog
        isOpen={isAddDialogOpen}
        setIsOpen={setIsAddDialogOpen}
        subsection={null}
        onSave={onAdd}
        mode="add"
      />

      {/* Edit Dialog */}
      <SubsectionDialog
        isOpen={!!editingSubsection}
        setIsOpen={(open) => !open && setEditingSubsection(null)}
        subsection={editingSubsection}
        onSave={handleSaveEdit}
        mode="edit"
      />
    </div>
  );
}
