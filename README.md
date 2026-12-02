# WTWR (What to Wear?)

## About the Project

**WTWR (What to Wear?)** is a full-stack weather-based wardrobe application that fetches live daily weather forecasts and recommends suitable clothing items based on temperature conditions (`hot`, `warm`, or `cold`). Alongside weather-driven recommendations, users can register and sign in, manage their profile details, add new garments, toggle likes on clothing items, switch between Fahrenheit (`°F`) and Celsius (`°C`), and delete items they own.

## Features & Recent Updates

- **Live Weather & Unit Toggle**: Pulls real-time forecast data and lets users switch seamlessly between Fahrenheit and Celsius.
- **Authentication & Profile Management**: Supports user registration, sign-in with JWT tokens, protected `/profile` routing, sign-out, and profile editing (`name` and `avatar`).
- **Wardrobe CRUD & Likes**: Allows users to create clothing items, view items filtered by weather or user ownership, like/unlike garments, and delete their own items with backend authorization checks.
- **Modal & Card Styling Polish**: Layered modals (`z-index`, visibility, and pointer-event transitions) cleanly above card headers and action buttons, refined the card like-button SVG so it renders uncropped, and updated login error messaging to display `"Email or password is incorrect"` on failed sign-ins.

## Technologies Used

### Frontend

- React & React Router
- Vite
- HTML5 & CSS3 (including React Context for current user and temperature unit)

### Backend & Database

- Node.js & Express.js
- MongoDB & Mongoose (`clothingitems` and `users` collections, owner authorization, and like array updates)
- JWT Authentication

## Links

- [Backend Repository (`se_project_express`)](https://github.com/AnthonyDJ-BAN/se_project_express)
- [Figma Design](https://www.figma.com/design/bfVOvqlLmoKZ5lpro8WWBe/Sprint-14_-WTWR?node-id=0-1&p=f)

## Project Pitch Video

Check out [this video](https://www.loom.com/share/99845b35d6664c219b14c93e2a830354), where I (Anthony DeJesus) present my **WTWR (What to Wear)** project, break down its architecture (React Context, custom hooks, and API integration), and discuss key UI modal layout challenges solved during development.
