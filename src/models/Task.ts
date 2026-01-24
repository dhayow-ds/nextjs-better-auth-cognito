import {Task} from "@/generated/prisma/client";

export interface ITask extends Task {
    name: string;
    description: string;
    dueDate:   string | null;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}