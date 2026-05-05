Movie Explorer
Final Project – API Integration Bridge

Project Overview:
This project is a movie browsing web application where users can search, filter, and explore different movies. It uses an API to fetch real movie data and display it in a clean and interactive way. Users can also watch trailers and save movies to their favorites.

Purpose:
The goal of this project is to demonstrate how we can connect a website to a public API and present the data in a way that users can easily understand and interact with.

API Used:
We used the TMDB (The Movie Database) API to retrieve movie data such as titles, ratings, genres, release dates, and trailers.

Features:

* Search for movies
* Filter by rating
* Filter by year
* Filter by genre
* Sort movies (by popularity, rating, or newest)
* Watch trailers
* Add and remove favorites
* Favorites panel
* Pagination for browsing more movies

Technologies Used:

* HTML
* CSS
* JavaScript (Vanilla JS)
* Fetch API

How to Run:

1. Open the project folder in VS Code
2. Run using Live Server (or open index.html in a browser)
3. Make sure you are connected to the internet

How the API Works in Our Project:
We used the `fetch()` function with async/await to request data from the API. The data is then filtered and displayed based on user input (search, filters, etc.). Movies are rendered dynamically on the page.

Error Handling:

* Displays a loading message while fetching data
* Shows an error message if something goes wrong
* Handles empty results properly

Security Note:
The API key is visible in the code since this is a frontend-only project. We understand that in real-world applications, this should be secured using a backend or environment variables.

Challenges We Faced:

* Making multiple filters work together
* Fixing dropdown issues (it was appearing in the wrong direction)
* Positioning elements like the favorites panel properly
* Ensuring the UI looks clean and responsive

Conclusion:
This project helped us understand how APIs work and how to integrate them into a website. As a group, we were able to build a functional and interactive movie application that is both user-friendly and responsive.
