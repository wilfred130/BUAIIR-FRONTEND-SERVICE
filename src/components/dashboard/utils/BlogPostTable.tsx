import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Pencil,
  Trash2,
  FolderOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ExpandableSubsections } from "./ExpandableSubsection";
import { BlogPost, Subsection } from "@/Types/blog";

interface BlogPostTableProps {
  posts: BlogPost[];
  onEdit: (post: BlogPost) => void;
  onDelete: (id: number) => void;
  onAddSubsection: (postId: number, data: Omit<Subsection, "id">) => void;
  onUpdateSubsection: (
    postId: number,
    subsectionId: number,
    data: Partial<Subsection>
  ) => void;
  onDeleteSubsection: (postId: number, subsectionId: number) => void;
}

export function BlogPostTable({
  posts,
  onEdit,
  onDelete,
  onAddSubsection,
  onUpdateSubsection,
  onDeleteSubsection,
}: BlogPostTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (id: number) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-10 "></TableHead>
            <TableHead>Blog Post</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="hidden md:table-cell">Author</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-12 text-muted-foreground"
              >
                <FolderOpen className="h-10 w-10 mx-auto mb-3 opacity-40" />
                <p className="font-medium">No blog posts yet</p>
                <p className="text-sm mt-1">
                  Add your first one to get started!
                </p>
              </TableCell>
            </TableRow>
          ) : (
            posts.map((item) => {
              const isExpanded = expandedRows.has(item.id);
              return (
                <React.Fragment key={item.id}>
                  <TableRow key={item.id}>
                    <TableCell className="w-10">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleRow(item.id)}
                        className="h-8 w-8 transition-transform"
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-primary" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-12 h-12 rounded-lg object-cover border border-border"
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
                    <TableCell>
                      <span className="text-xs px-2 py-1 rounded-full bg-accent text-accent-foreground">
                        {item.category}
                      </span>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {item.author}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(item)}
                          className="h-8 w-8"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDelete(item.id)}
                          className="h-8 w-8 text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  {isExpanded && (
                    <TableRow key={`${item.id}-subsections`}>
                      <TableCell colSpan={5} className="p-0">
                        <ExpandableSubsections
                          subsections={item.content}
                          onAdd={(data) => onAddSubsection(item.id, data)}
                          onUpdate={(subId, data) =>
                            onUpdateSubsection(item.id, subId, data)
                          }
                          onDelete={(subId) =>
                            onDeleteSubsection(item.id, subId)
                          }
                        />
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              );
            })
          )}
        </TableBody>
      </Table>
    </div>
  );
}
