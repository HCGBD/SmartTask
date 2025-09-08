import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import TaskForm from './TaskForm';
import { PlusCircle } from 'lucide-react';

export default function TaskCreateDialog({ onTaskAdded }) {
  const [open, setOpen] = useState(false);

  const handleTaskAdded = (task) => {
    onTaskAdded(task); // Passer la nouvelle tâche au parent
    setOpen(false); // Fermer le dialogue
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Ajouter une tâche
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Créer une nouvelle tâche</DialogTitle>
          <DialogDescription>
            Remplissez les détails de votre nouvelle tâche ici. Cliquez sur 'Ajouter' lorsque vous avez terminé.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <TaskForm 
            onTaskAdded={handleTaskAdded} 
            closeDialog={() => setOpen(false)} 
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
