# Sohojog

Sohojog is a community platform where people in Dhaka can create, join and track social service events such as winter clothes distribution, cleanup drives and tree plantation.

**Live site:**https://sohojog-events.vercel.app/

## Features

- Email and password registration with password validation, plus GitHub login
- Create, update and delete your own events, only the creator can change them
- Upcoming events page that shows only future events, with search and type filter
- Public event details page, login is required only to join an event
- Joined events page sorted by event date
- Light and dark theme toggle that remembers your choice
- JWT protected API, private routes verify the token on the server
- Loading skeletons, profile update and a live participant count on every event
- Fully responsive layout for mobile, tablet and desktop

## Tech Stack

Next.js (App Router), DaisyUI, BetterAuth with MongoDB adapter, Express.js, MongoDB, JWT

## Run Locally

1. Run `npm install`
2. Copy `.env.example` to `.env.local` and fill in your values
3. Run `npm run dev`

Server repository: https://github.com/Raiyan-Jisan/events-server