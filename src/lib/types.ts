export interface Task {
  id: string;
  label: string;
  subcategory: string;
  status: 'complete' | 'incomplete';
  what: string;
  why: string;
  help: {
    text: string;
    button: {
      text: string;
      url: string;
    };
  };
}

export interface Category {
  id: string;
  title: string;
  tasks: Task[];
}
