import { Skeleton } from '@/components/ui/skeleton';
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TaskList({ tasks, loading, error, onUpdateTask, onDeleteTask, onEditTask }) {

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    );
  }

  if (error) {
    return <p className="text-destructive">Erreur: {error}</p>;
  }

  return (
    <div>
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Vous n'avez aucune tâche pour le moment.</p>
          <p className="text-sm text-muted-foreground">Cliquez sur "Ajouter une tâche" pour commencer.</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li 
              key={task.id} 
              className={cn(
                "p-3 border rounded-lg bg-card shadow-sm flex items-center gap-4 transition-colors",
                task.completed && "bg-muted/50"
              )}
            >
              <Checkbox 
                id={`task-${task.id}`}
                checked={task.completed}
                onCheckedChange={(checked) => onUpdateTask(task.id, { completed: checked })}
                aria-label={`Marquer la tâche \"${task.title}\" comme complétée`}
              />
              <div className="flex-1">
                <label 
                  htmlFor={`task-${task.id}`}
                  className={cn(
                    "font-semibold cursor-pointer",
                    task.completed && "line-through text-muted-foreground"
                  )}
                >
                  {task.title}
                </label>
                {task.description && 
                  <p className={cn("text-sm text-muted-foreground mt-1", task.completed && "line-through")}>
                    {task.description}
                  </p>
                }
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {task.deadline && 
                  <span className={cn(task.completed && "line-through")}>
                    {new Date(task.deadline).toLocaleDateString('fr-FR')}
                  </span>
                }
                <span 
                  className={cn(
                    "font-medium text-foreground px-2 py-1 rounded-md text-xs",
                    task.priority === 'eleve' && "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300",
                    task.priority === 'moyen' && "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300",
                    task.priority === 'faible' && "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300",
                  )}
                >
                  {task.priority}
                </span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onSelect={() => onEditTask(task)}>Modifier</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => onDeleteTask(task.id)} className="text-destructive">Supprimer</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
