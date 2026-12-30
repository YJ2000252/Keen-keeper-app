# KeenKeeper

KeenKeeper is a simple web application where I can keep track of my friends and stay connected with them regularly. The main goal of this project is to make it easier to remember when I last contacted someone and when I should reach out again.

---

## About This Project

This project is based on a common real-life problem — we often forget to stay in touch with people. I built this app to manage relationships in a more organized way. It allows me to view all my friends, track interactions, and understand my communication habits.

---

## Technologies Used

* React
* React Router
* Tailwind CSS
* DaisyUI
* Recharts
* React Icons
* LocalStorage

---

## Deployment

The `public/_redirects` and `vercel.json` files route direct requests for app pages to the React app, so browser reloads on routes such as `/timeline` and `/friend/1` work on Netlify and Vercel.

## Features

### Friend List

All friends are loaded from a JSON file and displayed dynamically. Each friend has a status such as on-track, almost due, or overdue based on recent interaction.

---

### Interaction Tracking

Users can log interactions like calls, texts, and video chats. These are saved and shown in a timeline. There is also a filter option to view specific interaction types.

---

### Statistics

A separate stats section shows a visual overview of interactions using a pie chart. It updates automatically based on user activity.

---




