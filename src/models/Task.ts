export interface ITask extends Document {
    userId: string;
    name: string;
    description?: string;
    dueDate?: Date;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}