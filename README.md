# 📝 Project 21 — Blog with Posts

Build a multi-page blog application using React Router. This project expands on dynamic routing by introducing nested routes, a shared layout, and a custom 404 page, making the app feel much closer to a real-world website.

## 🎯 Project Overview

Create a blog where users can browse a list of posts and open individual articles using SEO-friendly URLs such as:

- `/`
- `/blog`
- `/blog/how-to-learn-react`

If a user visits an invalid URL or a blog post that doesn't exist, they should see a custom **Page Not Found** screen.

## ✨ Features

- Home page with featured blog posts
- Blog page displaying all posts
- Individual blog post pages using slugs
- Shared navigation bar across all pages
- Custom 404 page for invalid routes
- Back button using programmatic navigation
- Responsive and clean UI

## 🧠 Concepts Practiced

- React Router nested routes
- Shared layout components
- Dynamic routes with URL parameters (`useParams`)
- Programmatic navigation using `useNavigate()`
- Catch-all routes (`path="*"`)
- Conditional rendering for missing blog posts
- Rendering lists with `map()`
- Finding data using `find()`
- Component organization and routing structure

## 📂 Data Structure

Create a `blogposts.js` file containing **6 blog posts**.

Each post should include:

- `id`
- `slug`
- `title`
- `author`
- `date`
- `excerpt`
- `content`

Example slug:

```text
how-to-learn-react
```

Routes should use the slug instead of the id:

```text
/blog/how-to-learn-react
```

## 📌 Routes

| Route | Description |
| ------ | ----------- |
| `/` | Home page |
| `/blog` | List of all blog posts |
| `/blog/:slug` | Individual blog post |
| `*` | Custom 404 Page |

## ⚠️ 404 Requirements

The same **Page Not Found** component should appear for:

- Unknown URLs (e.g. `/random-page`)
- Invalid blog slugs (e.g. `/blog/post-that-does-not-exist`)

## 📦 Tech Used

- React
- React Router DOM
- JavaScript (ES6+)
- CSS or Tailwind CSS

## ▶️ How to Build

1. Create a shared `Layout` component with a navigation bar.
2. Add routes for Home, Blog, and Blog Details.
3. Store blog data in a separate file.
4. Use `useParams()` to get the blog slug.
5. Find the matching post with `find()`.
6. Show the 404 page if no matching post exists.
7. Add a Back button using `useNavigate(-1)`.

## 📚 Learning Outcome

By completing this project, you'll understand how modern React applications organize pages with layouts, nested routes, dynamic URLs, and robust error handling. These are essential concepts you'll use when building real-world dashboards, blogs, documentation sites, and other multi-page React applications.