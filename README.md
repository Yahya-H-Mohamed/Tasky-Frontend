# Tasky

Welcome to Tasky!

Tasky is a personal task management application that allows users to organise their tasks, deadlines and priorities in one place. Users can create an account, manage their personal tasks and organise them by priority, category and status. Tasky was developed using React for the frontend and Django REST Framework for the backend.

[View the live website](https://tasky-frontend-ctgo.onrender.com)

[View the backend repository](https://github.com/Yahya-H-Mohamed/Tasky-Backend)

## Table of Contents

- [Project Goals](#project-goals)
- [Agile Planning](#agile-planning)
- [User Experience](#user-experience)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Testing](#testing)
- [Bugs](#bugs)
- [Deployment](#deployment)
- [Security](#security)
- [Version Control](#version-control)
- [Future Improvements](#future-improvements)
- [Credits](#credits)

## Project Goals

The aim of Tasky is to provide users with a simple and accessible way to manage their daily tasks.

The main goals of the project are:

- Allow users to register and log into their own accounts.
- Allow users to create, view, edit and delete tasks.
- Help users organise their tasks and deadlines.
- Allow users to identify important and overdue tasks.
- Provide search and filtering functionality.
- Provide a responsive and user-friendly application.
- Ensure users can only access their own tasks.

## Agile Planning

GitHub Projects was used to plan and manage the development of Tasky using Agile methodology. User stories were organised into Todo, In Progress and Done columns to track development progress.

[View the GitHub Projects board](https://github.com/users/Yahya-H-Mohamed/projects/5/views/1)

### Sprints

The project was divided into four sprints:

- Sprint 1 - Planning and design.
- Sprint 2 - Backend development.
- Sprint 3 - Frontend development.
- Sprint 4 - Deployment, testing and documentation.

### User Stories

- As a user, I want to register an account so that I can manage my personal tasks. (Sprints 2 and 3)
- As a user, I want to log in so that I can access my tasks. (Sprints 2 and 3)
- As a user, I want to log out securely. (Sprints 2 and 3)
- As a user, I want to view my personal tasks. (Sprints 2 and 3)
- As a user, I want to create tasks. (Sprints 2 and 3)
- As a user, I want to edit my tasks. (Sprints 2 and 3)
- As a user, I want to delete tasks that I no longer need. (Sprints 2 and 3)
- As a user, I want to manage the status of my tasks. (Sprints 2 and 3)
- As a user, I want to set task priorities. (Sprints 2 and 3)
- As a user, I want to categorise my tasks. (Sprints 2 and 3)
- As a user, I want to identify overdue tasks. (Sprints 2 and 3)
- As a user, I want to search and filter my tasks. (Sprint 3)
- As a user, I want to receive feedback when actions succeed or fail. (Sprint 3)
- As a user, I want to use Tasky on different screen sizes. (Sprints 1 and 3)
- As a user, I want my tasks to remain private. (Sprint 2)

## User Experience

### Design

I wanted Tasky to have a simple and clean design that allows users to manage their tasks without unnecessary distractions. The application uses consistent colours, navigation, buttons and form layouts. Task cards are used to separate individual tasks and make their information easy to read.

### Wireframes

Figma was used to create wireframes before development began. The wireframes helped plan the layout and functionality of the application.

The following images show the original wireframes alongside screenshots of the deployed application.

#### Home Page

The home page introduces Tasky and provides clear options for registration and login.

**Wireframe**

![Home Page Wireframe](docs/wireframes/home.png)

**Final Implementation**

![Home Page Screenshot](docs/screenshots/home.png)

#### Registration Page

The registration page was designed with a centred form to keep the registration process simple.

**Wireframe**

![Registration Page Wireframe](docs/wireframes/registration.png)

**Final Implementation**

![Registration Page Screenshot](docs/screenshots/registration.png)

#### Login Page

The login page follows a similar layout to the registration page to maintain consistency.

**Wireframe**

![Login Page Wireframe](docs/wireframes/login.png)

**Final Implementation**

![Login Page Screenshot](docs/screenshots/login.png)

#### Dashboard

The dashboard was designed to display task statistics, search and filtering controls, and individual task cards.

**Wireframe**

![Dashboard Wireframe](docs/wireframes/dashboard.png)

**Final Implementation**

![Dashboard Screenshot](docs/screenshots/dashboard.png)

#### Task Form

The create and edit task pages share a similar form layout to make task management straightforward.

**Wireframe**

![Task Form Wireframe](docs/wireframes/task-manager.png)

**Final Implementation**

![Task Form Screenshot](docs/screenshots/task-manager.png)

#### Mobile Dashboard

The mobile dashboard uses a single column of task cards and a collapsible navigation menu.

**Wireframe**

![Mobile Dashboard Wireframe](docs/wireframes/mobile-layout.png)

**Final Implementation**

![Mobile Dashboard Screenshot](docs/screenshots/dashboard-mobile.png)

### Final Design

The final application follows the main layouts established in the wireframes. Task cards are displayed in two columns on larger screens and one column on smaller screens. The mobile filtering controls were changed from collapsible controls to stacked controls so that users can easily access all available filters. Bootstrap and custom CSS were used to make the application responsive.

### Accessibility

The following accessibility considerations were implemented:

- Clear and visible form labels.
- Descriptive buttons and links.
- Visible keyboard focus indicators.
- Consistent navigation.
- Responsive layouts.
- Readable text and colours.
- Text labels alongside coloured priority indicators.
- Clear success and error messages.
- Confirmation before deleting tasks.

## Features

### Home Page

- Introduces users to Tasky.
- Provides links to register and log in.

### Navigation Bar

- Displays Home, Login and Register links when logged out.
- Displays Dashboard, the user's username and Logout when logged in.
- Collapses into a mobile navigation menu on smaller screens.

### Registration

- Allows new users to create an account.
- Requires a username, password and password confirmation.
- Displays validation errors for invalid information.
- Logs the user in following successful registration and login.

### Login

- Allows registered users to access their accounts.
- Displays an error message when incorrect credentials are entered.
- Redirects authenticated users to the dashboard.

### Logout

- Allows users to log out.
- Removes authentication information from the browser.
- Sends a request to invalidate the authentication token on the backend.

### Dashboard

- Displays the authenticated user's personal tasks.
- Displays the total number of tasks.
- Displays the number of To Do, In Progress and Completed tasks.
- Updates task statistics when tasks are created, edited or deleted.
- Displays a message when the user has no tasks.

### Create Task

Users can create tasks with the following information:

- Title.
- Description (optional).
- Due date.
- Priority.
- Category.
- Status.

The form validates required fields before submitting information to the API.

### Edit Task

- Allows users to update existing tasks.
- Displays the task's existing information in the form.
- Allows users to save or cancel their changes.
- Validates the information before saving.

### Delete Task

- Allows users to delete their tasks.
- Displays a confirmation prompt before deleting.
- Updates the dashboard following successful deletion.

### Task Priority

Users can assign the following priorities:

- Low.
- Medium.
- High.

Different colours and text labels are used to identify each priority.

### Task Categories

Users can organise tasks into the following categories:

- Personal.
- Work.
- Study.
- Other.

### Task Status

Users can assign the following statuses:

- To Do.
- In Progress.
- Completed.

### Overdue Tasks

Incomplete tasks with a due date in the past are automatically marked as overdue. The overdue indicator is removed when the task is completed.

### Search and Filtering

- Users can search for tasks by title.
- Searches are case-insensitive.
- Tasks can be filtered by status, priority and category.
- Multiple filters can be applied together.
- Users can clear all filters using the Clear Filters button.
- A message is displayed when no tasks match the selected filters.

### User Feedback

Success and error messages are displayed following user actions, including:

- Registration.
- Login.
- Logout.
- Task creation.
- Task editing.
- Task deletion.
- API errors.

### Task Privacy

Users must be logged in to access the dashboard and task forms. Users can only access and manage their own tasks. Task ownership is enforced by the backend API.

### Responsive Design

The application is designed to work on desktop, tablet and mobile devices.

## Technologies Used

### Languages

- HTML.
- CSS.
- JavaScript.
- JSX.

### Frameworks and Libraries

- React - Used to build the frontend application.
- Bootstrap - Used for responsive layouts and styling.
- React Router - Used for navigation between pages.
- Axios - Used to communicate with the backend API.

### Other Tools

- Visual Studio Code - Used to write and edit code.
- Vite - Used to develop and build the React application.
- ESLint - Used to validate JavaScript and JSX code.
- Git - Used for version control.
- GitHub - Used to store the project repository.
- GitHub Projects - Used for Agile project management.
- Figma - Used to create wireframes.
- Chrome Developer Tools - Used for testing and debugging.
- Lighthouse - Used for accessibility testing.
- Render - Used to deploy the frontend application.

## Testing

Manual testing was carried out throughout development and repeated on the deployed application. Separate test accounts were used to test authentication and task privacy.

### Authentication and Navigation Testing

- Tested the navigation links on desktop and mobile devices. The correct pages were displayed.
- Registered using valid information. The account was created and the user was logged in.
- Attempted to register with empty fields, an existing username, mismatching passwords and invalid passwords. Registration was prevented and validation feedback was displayed.
- Logged in using valid and incorrect credentials. Valid credentials allowed access to the dashboard, while incorrect credentials displayed an error message.
- Checked the navigation bar before and after logging in. The correct links and username were displayed.
- Refreshed the dashboard while logged in. The user remained logged in.
- Logged out and attempted to access protected pages. The user was redirected to the login page.
- Replaced the authentication token with an invalid token during local testing. The invalid session was cleared and the user was asked to log in again.

### Task Management Testing

- Tested the dashboard with and without existing tasks. The correct task information or empty dashboard message was displayed.
- Created tasks using valid information, including a task without an optional description. The tasks were successfully created and displayed on the dashboard.
- Attempted to create tasks with missing required fields and a title containing only spaces. Submission was prevented.
- Edited existing tasks and checked that the forms displayed the original task information. Changes were saved and displayed correctly.
- Cancelled task creation and editing. No unwanted changes were saved.
- Tested cancelling and confirming task deletion. Tasks were only removed when deletion was confirmed.
- Checked the dashboard counters after creating, editing and deleting tasks. The counters updated correctly.
- Refreshed the dashboard after making changes. Saved tasks and changes remained available, and deleted tasks did not reappear.
- Created an incomplete task with a past due date. The overdue indicator appeared, disappeared when the task was completed and returned when the task was reopened during local testing.
- Searched for tasks using partial titles and different letter cases. The correct matching tasks were displayed.
- Tested status, priority and category filters individually and together. Only matching tasks were displayed.
- Tested searches with no matching tasks and selected Clear Filters. The appropriate message was displayed and clearing the filters restored all tasks.
- Checked the overall task counters while filtering. The counters remained unchanged.

### Task Privacy and Error Handling Testing

- Created tasks using one account and logged into a second account. The first user's tasks were not visible.
- Attempted to access another user's task edit URL. Access was rejected.
- Logged back into the original account. The original tasks remained available.
- Stopped the local backend and attempted to load and delete tasks. Error messages were displayed and the task selected for deletion remained on the dashboard.
- Restarted the backend and repeated the deletion. The task was deleted successfully.

### Responsive Testing

The application was tested using Chrome Developer Tools at the following screen sizes:

- Desktop - 1440 x 900.
- Tablet - 768 x 1024.
- Mobile - 390 x 844.
- Small mobile - 320 x 568.

Navigation, forms, task cards, search and filtering controls were checked at different screen sizes. The application remained usable, with readable text, accessible controls and no unwanted horizontal scrolling.

### Accessibility Testing

- Tested keyboard navigation using the Tab key. Interactive controls could be accessed and focus indicators were visible.
- Checked form labels and button descriptions. Controls were clearly identified.
- Checked priority and overdue indicators. Information was displayed using text as well as colour.

Lighthouse was also used to test the accessibility of the dashboard during local development.

The dashboard achieved an accessibility score of 100. This result applies to the dashboard that was tested.

![Lighthouse Accessibility Testing](docs/screenshots/lighthouse.png)

### Code Validation

ESLint was used to validate the JavaScript and JSX code.

The following command was used:

```bash
npm run lint
```

The production build was checked using:

```bash
npm run build
```

The linting and build checks completed successfully. The production build was also previewed locally before deployment.

### Deployed Application Testing

The main functionality was tested again on the deployed application to ensure that it matched the development version. This included authentication, task management, search and filtering, task privacy and responsive design. A nested application page was also refreshed to check that the Render rewrite rule supported React Router.

The deployed application behaved as expected during these tests.

## Bugs

The following issues were encountered during development:

- Conflicting Node.js versions caused issues during project setup. This was resolved by correcting the local Node.js installation.
- GitHub authentication issues prevented changes from being pushed. This was resolved by reconfiguring Git authentication.

Button styling and keyboard focus indicators were also improved during development and a rewrite rule was configured on Render to support refreshing pages that use React Router.

## Deployment

### Local Deployment

To run the frontend locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/Yahya-H-Mohamed/Tasky-Frontend.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Tasky-Frontend
   ```

3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Create a .env file in the root directory.

5. Add the following environment variable:

   ```env
   VITE_API_URL=http://127.0.0.1:8000/api/
   ```

6. Follow the local deployment instructions in the backend repository and start the backend server.

7. Start the frontend development server:

   ```bash
   npm run dev
   ```

8. Open the local URL displayed in the terminal.

### Render Deployment

The frontend was deployed using Render as a Static Site.

The following steps were used:

1. Log into Render.
2. Select New and then Static Site.
3. Connect the Tasky frontend GitHub repository.
4. Select the main branch.
5. Leave the root directory blank.
6. Set the build command to:

   ```bash
   npm ci && npm run build
   ```

7. Set the publish directory to:

   ```text
   dist
   ```

8. Add the following environment variable:

   ```env
   VITE_API_URL=https://tasky-backend-f7d2.onrender.com/api/
   ```

9. Deploy the application.
10. Add a rewrite rule using the following settings:

    - Source: /*
    - Destination: /index.html
    - Action: Rewrite

11. Update the backend's CORS_ALLOWED_ORIGINS environment variable with the deployed frontend URL.
12. Redeploy the backend.
13. Test the deployed application.

## Security

- Local environment files are excluded from Git using the .gitignore file.
- Database credentials and backend secret keys are not stored in the frontend.
- The frontend API URL is public configuration.
- Protected pages require authentication.
- Task ownership is enforced by the backend.
- The deployed application uses HTTPS.

## Version Control

Git and GitHub were used throughout development. Changes were committed regularly with descriptive commit messages to track the development of the application.

## Future Improvements

The following features could be added in the future:

- Task attachments.
- Shared tasks.
- Calendar views.
- Task reminders.

The application uses free hosting services, which may cause delays when the backend has been inactive.

## Credits

- [React Documentation](https://react.dev/) - For guidance on React components, hooks and state management.
- [Bootstrap Documentation](https://getbootstrap.com/) - For responsive layouts, forms and styling.
- [React Router Documentation](https://reactrouter.com/) - For navigation and routing.
- [Axios Documentation](https://axios-http.com/) - For communicating with the backend API.

### Inspiration

- [Todoist](https://todoist.com/) - Inspiration for task management functionality.