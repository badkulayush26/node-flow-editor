# VectorShift Frontend

React frontend for the node-based visual editor.

## Architecture & Features

- **Config-Driven Nodes**: `BaseNode` accepts a configuration object to dynamically render handles and calculate their vertical spacing, keeping node definitions DRY.
- **Dynamic Text Node**: Debounced regex extraction of `{{ variable }}` patterns to automatically generate unique input handles.
- **Custom UI**: Dark theme styling, non-intrusive toast notifications for backend responses, and custom React Flow minimap styling.

## Tech Stack

- React
- React Flow
- Zustand

## Run the application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

*Make sure the backend API is running on port 8000.*
