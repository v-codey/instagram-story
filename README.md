## Build "Instagram Stories" feature

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




<details> <summary>Task</summary>

Develop a simplified version of the Instagram Stories feature. This application should allow users to view a series of "stories" - short, temporary posts that disappear after a set period (for the purposes of this assignment, the disappearance logic does not need to be implemented). The focus will be on the user interface and interaction, rather than backend logic or persistence.

## Features
- Build this only for mobile and not desktop.

- A list of stories (only images) should be visible in a smaller view in a horizontally scrollable list.

- Fetch the list of stories from an external file.

- User should be able to start viewing one of the available stories from list.

- The user should be able to manually navigate between stories using UI controls. Tapping on the left side of an open story should take the user to the previous story. Tapping on the right side of an open story should take the user to the next story.

- Stories should automatically advance to the next one after 5 seconds. The loading states should be handled properly.

- Do NOT use any external library for the core functionality.

- Optional: Use transitions for smoother story viewing.

Record one video showing the demo of what you’ve built by opening the deployed link on your browser. Use Loom or any other tool to record yourself and your computer screen. Minimum duration should be 2 minutes, maximum 5 minutes and the ideal length would be around 3-4 minutes. 

IMPORTANT NOTE: You have to show your face as well. Make sure to speak in English while showing the demo.


