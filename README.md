# CMM Manager

A simple web app that helps a Chinmaya Mission committee run its meetings,
actions and projects in one place, on a phone or a computer.

> **This is a demo.** All the people and data are made up, and nothing is saved.
> Anything you change resets when you refresh the page.

## What it's for

Things agreed in meetings are easy to lose track of. CMM Manager is meant to
make it clear what is being discussed, who is doing what, and how each project
is going, without the clutter of bigger tools.

## What it does

- **Home:** your actions, the next meeting, project progress and new agenda items.
- **Meetings:** a month or week calendar. Each meeting has its own page with an
  agenda people can read beforehand.
- **Actions:** a board of who is doing what and by when, sorted into Tasks,
  Ongoing, Completed and Rejected.
- **Projects:** a timeline (Gantt chart) of each project's milestones, showing
  what is done and what is running late.

It also has light and dark modes.

## How it works

The demo runs entirely in the browser. It asks for your name when it opens, then
loads sample data that you can add to, edit and delete. There are no accounts and
no database yet; those come after feedback on the demo.

It is built with React, TypeScript, Vite and Tailwind CSS.

## Running it

You need [Node.js](https://nodejs.org) 22 or newer.

```
cd client
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

## Folders

- `client/`: the app
- `docs/`: decisions, progress and the to-do list
