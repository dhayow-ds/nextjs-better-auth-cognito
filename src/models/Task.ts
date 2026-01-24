export interface ITask extends Document {
    name: string;
    description?: string;
    dueDate?: Date;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}