# **App Name**: Event Compass

## Core Features:

- Checklist Display: Displays a dynamic checklist of tasks categorized by event lifecycle phases (Setup, Ticketing, Marketing).
- Task Interaction: Enables users to mark tasks as 'Complete' or 'Incomplete' using checkboxes.
- Progress Tracking: Calculates and displays a visual representation of the completion percentage.
- Contextual Education: Includes a 'Why' or 'Tip' section for each task, explaining its value and relevance; serves as a helpful tool to suggest configurations.
- Persistence: Saves user progress locally using the browser's localStorage API, ensuring data persistence across sessions without login.
- Content Structure: JSON structure to manage checklist categories, task items, unique identifiers, task labels, descriptions, and statuses.
- Reset Capability: Enables users to clear their progress entirely via a 'Clear All' button.

## Style Guidelines:

- Primary color: Vibrant blue (#137FEC) for a modern, trustworthy feel, referencing the existing MakeMyPass style.
- Background color: Dark gray (#101922) for a professional look. Compliments the dark theme inspired by MakeMyPass.
- Accent color: Purple (#A020F0) for highlights and interactive elements.
- Body and headline font: 'Inter', a sans-serif font for a clean and modern look, following the design guidelines from MakeMyPass.
- Use Material Symbols Outlined for clear, consistent, and recognizable icons. The MakeMyPass site relies heavily on Google's Material Symbols.
- Emulate the existing site MakeMyPass (see above) by using distinct sections for categories. Use whitespace and visual dividers to separate tasks within each category.
- Subtle transitions on task completion and category expansion/collapse.