import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { Subsection } from "@/Types/blog";

interface SubsectionRowProps {
  subsection: Subsection;
  onEdit: (subsection: Subsection) => void;
  onDelete: (id: number) => void;
}

export function SubsectionRow({
  subsection,
  onEdit,
  onDelete,
}: SubsectionRowProps) {
  return (
    <TableRow>
      <TableCell className="font-medium text-sm">
        {subsection.subtitle}
      </TableCell>
      <TableCell className="text-sm text-muted-foreground line-clamp-2">
        {subsection.description}
      </TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(subsection)}
            className="h-7 w-7"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(subsection.id)}
            className="h-7 w-7 text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
