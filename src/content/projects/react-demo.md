---
title: React demo
summary: A very small React app that shows one idea clearly, passing data from a child component up to its parent.
repo: https://github.com/rrrgit25/react-demo-1
live: https://rrrgit25.github.io/react-demo-1/
stack: [React, Vite, JavaScript]
order: 6
---

In React, data flows down through props. To send something up, the parent passes a function to the child, and the child calls it.

Here the child is a form. When you submit it, it calls the parent's function, the parent stores the result in state, and a `Contact` component displays it.

## What to look at first

Read `ParentComponent.jsx`, then `ChildComponent.jsx`, with the live site open beside them.
