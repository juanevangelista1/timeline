# Airtable Timeline

## Overview

This project is a responsive and interactive timeline component, inspired by the UI of Jira. It visualizes tasks by organizing them into horizontal lanes, maximizing space by placing non-overlapping items together. Key features include zoom functionality, drag-and-drop to adjust dates, and resizing to change task duration.

## Features

- **Compact Lane Assignment**: An algorithm efficiently assigns tasks to lanes, ensuring a compact and readable layout.
- **Zoom Controls**: Users can zoom in and out to change the timeline scale, allowing for both detailed and high-level views.
- **Drag-and-Drop**: Tasks can be dragged horizontally to change their start and end dates.
- **Resize Functionality**: Items can be resized from the right handle to modify their duration.
- **Design**: The design features a dark aesthetic with a background gradient and a color-coded priority system, inspired by Jira's timeline view.

## Design Decisions

The design prioritizes a familiar and intuitive user experience. The layout, including the use of compact lanes, was inspired by professional project management tools like **Jira**. The dark theme and color-coded priority system were chosen to enhance readability and allow for quick identification of task status, following best practices for data visualization.

## Areas for Improvement

- **Inline Editing**: Implement a feature to allow users to double-click on a task to edit its name directly on the timeline.
- **Dark/Light Mode**: Add a toggle to switch between a dark and a light theme for improved accessibility and user preference.
- **Enhanced Resizing**: Refine the resizing functionality for a smoother user experience and clearer visual feedback.

## Testing Strategy

To ensure robustness, a comprehensive testing strategy would include:

- **Unit Tests**: Using Jest for core utilities (`dateUtils`, `laneAssignment`) and hooks (`useTimeline`).
- **Component Tests**: Using React Testing Library to verify user interactions with components like `Timeline` and `TimelineItem`.
- **End-to-End Tests**: Using Cypress to simulate full user flows, such as dragging, resizing, and verifying data updates.
- **Performance Tests**: To confirm the component remains responsive with large datasets.

## How to Run

1. Navigate to the project directory.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the development server.
