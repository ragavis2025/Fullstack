
import { z } from "zod";

export const taskSchema = z.object({
    title: z.string().min(3, "Title must contain at least 3 characters"),
    description: z.string().min(5, "Description is required"),
    project: z.string().min(3, "Project is required"),
    assignedTo: z.string().min(1, "Please select a user"),
    dueDate: z.string().min(1, "Due date is required")
});

export const statusSchema = z.object({
    status: z.enum(["Pending", "In Progress", "Completed"])
});
