import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import TaskForm from './TaskForm';

export default function TaskEditDialog({ task, onTaskUpdated, isOpen, onOpenChange }) {
  if (!task) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Modifier la tâche</DialogTitle>
          <DialogDescription>
            Mettez à jour les détails de votre tâche ici. Cliquez sur 'Enregistrer' lorsque vous avez terminé.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <TaskForm 
            isEditMode={true}
            initialData={task}
            onTaskUpdated={onTaskUpdated}
            closeDialog={() => onOpenChange(false)} 
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
