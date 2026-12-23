# Assignment 2: Personal Portfolio Management System

## Student Information

**Name:** Balyasnyy Alisher  
**Group:** SE-2510

## Project Objective

The goal of this project is to create a Personal Portfolio Management System using Node.js and Express.js.

The application allows users to manage personal profiles. Users can view, create, update and delete profiles through a REST API.

The project uses MVC architecture to organize the code into Models, Controllers and Routes.

## Project Structure

I organized the project into separate folders and files. This makes the code easier to understand and manage.

```text
portfolio-management/
├── controllers/
│   └── profileController.js
├── middleware/
│   ├── errorHandler.js
│   ├── requestLogger.js
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── screenshots/
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

The `models` folder manages profile data. The `controllers` folder processes requests. The `routes` folder contains API routes. The `middleware` folder contains validation, logging and error handling.

## 1. Project Initialization

First, I created a new Node.js project using the `npm init -y` command. After that, I installed Express.js using `npm install express`.

I also created folders for models, controllers, routes, middleware and screenshots.

![Project Initialization](screenshots/01-project-initialization%20-and-install-express.png)

## 2. Express Server Setup

In this step, I created the `app.js` file. I used Express.js to create a server on port 3000.

I also added `express.json()` to read JSON data from requests. I tested the server in my browser.

![Express Server](screenshots/02-express-server.png)

## 3. Profile Model

I created `profileModel.js` inside the models folder.

The Model stores profile information in a JavaScript array. Each profile has an ID, name, email, professional title and biography.

I added functions to get, create, update and delete profiles.

![Profile Model](screenshots/03-profile-model.png)

## 4. Profile Controller

I created `profileController.js` inside the controllers folder.

The Controller works with the Model and processes HTTP requests. It also sends JSON responses to the user.

I created five functions for profile management:
- Get all profiles.
- Get one profile by ID.
- Create a new profile.
- Update a profile.
- Delete a profile.

![Profile Controller 1](screenshots/04-profile-controller1.png)

![Profile Controller 2](screenshots/04-profile-controller2.png)

![Profile Controller Export](screenshots/04-profile-controller-export.png)

## 5. Modular Routing

I created `profileRoutes.js` inside the routes folder.

I used `express.Router()` to create separate routes for profile management.

Then I connected the routes with the Controller and added them to `app.js`.

![Profile Routes](screenshots/05-profileRoutes.png)

![Routes Connection](screenshots/05-connection-profile-route-with-app.png)

![API Profiles](screenshots/05-success-api-profile.png)

## 6. Profile Management and CRUD Operations

I implemented all required CRUD operations.
## API Endpoints Documentation

The application provides five API endpoints for profile management.

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get a profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

### Profile Data Example

A profile contains the following fields:

- `id` - Unique profile ID.
- `name` - Person's name.
- `email` - Email address.
- `professionalTitle` - Professional position.
- `biography` - Short personal biography.

All endpoints were tested using Postman.

### GET All Profiles

![GET All Profiles](screenshots/08-get-all-profiles.png)

### GET Profile by ID

![GET Profile](screenshots/09-get-profile-by-id.png)

### POST Create Profile

![POST Profile](screenshots/10-post-create-profile.png)

### PUT Update Profile

![PUT Profile](screenshots/11-put-update-profile.png)

### DELETE Profile

![DELETE Profile](screenshots/12-delete-profile.png)



## 7. Middleware and Validation

I created `validateProfile.js` inside the middleware folder.

This middleware checks the profile information before creating or updating a profile.

It checks:
- All required fields.
- Field data types.
- Empty values.
- Email format.

If the data is incorrect, the server returns a 400 Bad Request response.

![Validation Error](screenshots/13-validation-error.png)

![Invalid Email](screenshots/13-validation-error-email.png)

## 8. Request Logging

I created `requestLogger.js` to show information about incoming requests in the terminal.

It shows the request method, URL and date.

![Request Logger](screenshots/14-request-logger.png)

## 9. Error Handling

I created `errorHandler.js` to manage errors in one place.

The application handles:
- 400 Bad Request for invalid JSON.
- 404 Not Found for unknown routes and missing profiles.
- 500 Internal Server Error for unexpected errors.

I tested these errors using Postman.

![Missing Profile](screenshots/13-error-get-not-existing-profile.png)

![Unknown Route](screenshots/13-error-get-unknown-route.png)

![Invalid JSON](screenshots/15-invalid-json.png)

![Error Handling](screenshots/16-error-handling.png)

## 10. Summary

During this assignment, I learned how to work with Node.js and Express.js.

I created a backend application for managing personal profiles. I learned about MVC architecture, routes, controllers, models and middleware.

I also implemented CRUD operations and tested the API using Postman.

This assignment helped me understand how a backend application works and how to organize code into separate files.
