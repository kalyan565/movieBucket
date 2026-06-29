# 🎬 MovieBucket

MovieBucket is a React-based movie browsing application that allows users to search, filter, and manage their personal watchlist. The application demonstrates the fundamentals of React, component-based architecture, routing, and state management.

MovieBucket URL : https://kalyan565.github.io/movieBucket/

---

## 🚀 Features

- 🔍 Search movies by title
- 🎭 Filter movies by genre
- ⭐ Filter movies based on rating
- ❤️ Add or remove movies from a Watchlist
- 🧭 Navigate between Home and Watchlist using React Router
- 📱 Responsive and clean UI
- 🖼️ Default image fallback for missing posters

---

## 🛠️ Technologies Used

- React.js
- React Router DOM
- JavaScript (ES6+)
- HTML5
- CSS3

---

## 📚 React Concepts Used

### 1. Functional Components
The application is built entirely using React Functional Components.

Examples:
- App
- Header
- Footer
- MoviesGrid
- MovieCard
- WatchList

---

### 2. JSX

Used JSX to create reusable UI components.

```jsx
<MovieCard
    movie={movie}
    isWatchListed={watchList.includes(movie.id)}
    toggleWatchList={toggleWatchList}
/>
```

---

### 3. Props

Data is passed from parent components to child components using props.

Example:

- movies
- watchList
- toggleWatchList

---

### 4. useState Hook

Used for managing application state.

```javascript
const [movies, setMovies] = useState([]);
const [watchList, setWatchList] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [genre, setGenre] = useState("All genres");
const [rating, setRating] = useState("All");
```

---

### 5. useEffect Hook

Used to fetch movie data from the local JSON file after the component renders.

```javascript
useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/movies.json`)
        .then(response => response.json())
        .then(data => setMovies(data));
}, []);
```

---

### 6. Event Handling

Implemented various event handlers.

- onClick
- onChange
- onError

Examples:

- Search input
- Rating filter
- Genre filter
- Watchlist toggle
- Image fallback

---

### 7. Conditional Rendering

Used conditional rendering for:

- Watchlist status
- Rating colors
- Button labels

Example:

```jsx
{isWatchListed ? "In Watchlist" : "Add to Watchlist"}
```

---

### 8. Rendering Lists

Used the JavaScript map() method to render movie cards dynamically.

```javascript
filteredMovies.map(movie => (
    <MovieCard />
))
```

---

### 9. Array Methods

Implemented several JavaScript array methods.

- map()
- filter()
- includes()

Examples:

- Search movies
- Filter by rating
- Filter by genre
- Manage watchlist

---

### 10. React Router

Implemented client-side routing using React Router.

Routes:

- Home
- WatchList

Components used:

- HashRouter
- Routes
- Route
- Link

---

### 11. State Lifting

The watchlist state is maintained in the App component and shared across child components using props.

```
App
│
├── MoviesGrid
│      └── MovieCard
│
└── WatchList
```

---

### 12. Component Reusability

The MovieCard component is reused in both:

- Home Page
- WatchList Page

---

### 13. Filtering Logic

Implemented multiple filters simultaneously.

- Search by movie title
- Filter by genre
- Filter by rating

---

### 14. Image Error Handling

Implemented a fallback image when a movie poster is unavailable.

```jsx
onError={handleError}
```

---

### 15. Dynamic CSS

Applied CSS classes dynamically based on movie ratings.

```javascript
getRatingClass(movie.rating)
```

---

## 📂 Project Structure

```
moviebucket
│
├── public
│   ├── images
│   ├── movies.json
│   └── index.html
│
├── src
│   ├── components
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── MovieCard.js
│   │   ├── MoviesGrid.js
│   │   └── WatchList.js
│   │
│   ├── App.js
│   ├── styles.css
│   └── index.js
│
├── package.json
└── README.md
```

---

## ▶️ Installation

Clone the repository

```bash
git clone https://github.com/your-username/moviebucket.git
```

Navigate to the project

```bash
cd moviebucket
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm start
```

Build the application

```bash
npm run build
```

Deploy to GitHub Pages

```bash
npm run deploy
```

---

## 🎯 Learning Outcomes

This project demonstrates:

- React Functional Components
- Hooks (useState & useEffect)
- Component Reusability
- Props
- State Management
- React Router
- Conditional Rendering
- Dynamic Rendering
- Event Handling
- Filtering & Searching
- Responsive UI Design

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- Search Feature
- Filter by Genre
- Filter by Rating
- WatchList Page

---

## 👨‍💻 Author

**Sai Kalyan**

React Developer | Java Developer
