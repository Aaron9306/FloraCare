import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Task } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface TaskItemProps {
  task: Task;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}

export default function TaskItem({ task, icon, bgColor, iconColor }: TaskItemProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const completeTaskMutation = useMutation({
    mutationFn: () => apiRequest("PATCH", `/api/tasks/${task.id}`, { completed: true }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({
        title: "Task completed!",
        description: `${task.title} has been marked as complete.`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to complete task. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getTimeText = () => {
    const now = new Date();
    const dueDate = new Date(task.dueDate);
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) !== 1 ? 's' : ''}`;
    } else if (diffDays === 0) {
      return "Due today";
    } else {
      return `Due in ${diffDays} day${diffDays !== 1 ? 's' : ''}`;
    }
  };

  return (
    <div className={`flex items-center space-x-3 p-3 ${bgColor} rounded-lg`}>
      <div className={iconColor}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{task.title}</p>
        <p className="text-xs text-gray-600">{getTimeText()}</p>
      </div>
      <Button
        size="sm"
        variant="ghost"
        className={`${iconColor} hover:${iconColor.replace('text-', 'bg-').replace('-600', '-100')}`}
        onClick={() => completeTaskMutation.mutate()}
        disabled={completeTaskMutation.isPending}
      >
        <Check className="w-4 h-4" />
      </Button>
    </div>
  );
}
