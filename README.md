<h1 align="center">🚀 ProjectFlow</h1>

<p align="center">
  <strong>A full-stack project management platform for organizing projects, tasks, progress, and team members.</strong>
</p>

<p align="center">
  <a href="https://projectflow-gfi6.onrender.com">Live Demo</a>
  &nbsp; • &nbsp;
  <a href="https://github.com/Shreyash90sin/ProjectFlow">GitHub Repository</a>
</p>

<hr>

<h2>📌 About</h2>

<p>
  <strong>ProjectFlow</strong> is a full-stack project management application built using the
  <strong>MERN stack</strong>.
</p>

<p>
  It provides a centralized workspace where users can create and manage projects,
  organize tasks, track progress, and manage project members.
</p>

<p>
  The application uses <strong>React</strong> for the frontend,
  <strong>Node.js + Express</strong> for the backend, and
  <strong>MongoDB Atlas</strong> for persistent cloud storage.
</p>

<hr>

<h2>✨ Features</h2>

<h3>🔐 Authentication</h3>

<ul>
  <li>User registration</li>
  <li>User login</li>
  <li>JWT-based authentication</li>
  <li>Protected API routes</li>
  <li>Persistent authentication using local storage</li>
  <li>Logout functionality</li>
  <li>Change password</li>
  <li>Forgot password</li>
  <li>Password reset</li>
</ul>

<h3>📊 Dashboard</h3>

<ul>
  <li>Total project statistics</li>
  <li>Projects currently in progress</li>
  <li>Completed projects</li>
  <li>Project overview cards</li>
  <li>Workspace-style project management</li>
</ul>

<h3>📁 Project Management</h3>

<ul>
  <li>Create projects</li>
  <li>View projects</li>
  <li>View individual project details</li>
  <li>Update projects</li>
  <li>Delete projects</li>
  <li>Set project status</li>
  <li>Add project descriptions</li>
</ul>

<h3>👥 Project Members</h3>

<ul>
  <li>Add members using their email address</li>
  <li>Remove members from projects</li>
  <li>Associate users with specific projects</li>
</ul>

<h3>✅ Task Management</h3>

<ul>
  <li>Create tasks</li>
  <li>View project tasks</li>
  <li>Update tasks</li>
  <li>Delete tasks</li>
  <li>Organize tasks inside individual projects</li>
</ul>

<h3>💾 Persistent Cloud Storage</h3>

<p>
  ProjectFlow uses <strong>MongoDB Atlas</strong> to persist application data.
  Projects, tasks, users, and project members remain available after refreshing
  or restarting the application.
</p>

<hr>

<h2>🛠️ Tech Stack</h2>

<table>
  <tr>
    <th>Category</th>
    <th>Technology</th>
  </tr>
  <tr>
    <td>Frontend</td>
    <td>React, Vite, JavaScript, HTML, CSS</td>
  </tr>
  <tr>
    <td>Backend</td>
    <td>Node.js, Express.js</td>
  </tr>
  <tr>
    <td>Database</td>
    <td>MongoDB Atlas</td>
  </tr>
  <tr>
    <td>Authentication</td>
    <td>JWT, bcryptjs</td>
  </tr>
  <tr>
    <td>API</td>
    <td>REST API, Fetch API</td>
  </tr>
  <tr>
    <td>Deployment</td>
    <td>Render</td>
  </tr>
  <tr>
    <td>Version Control</td>
    <td>Git, GitHub</td>
  </tr>
</table>

<hr>

<h2>🏗️ Architecture</h2>

<pre>
                    ┌─────────────────────┐
                    │    User / Browser   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │    React + Vite     │
                    │      Frontend       │
                    └──────────┬──────────┘
                               │
                          REST API
                               │
                               ▼
                    ┌─────────────────────┐
                    │   Node.js + Express │
                    │       Backend       │
                    └──────────┬──────────┘
                               │
                            Mongoose
                               │
                               ▼
                    ┌─────────────────────┐
                    │    MongoDB Atlas    │
                    │      Database       │
                    └─────────────────────┘
</pre>

<hr>

<h2>📂 Project Structure</h2>

<pre>
ProjectFlow/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Project.js
│   │   ├── Task.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── projectRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   │
│   │   ├── components/
│   │   │   ├── CreateProjectModal.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Auth.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── ProjectDetails.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── README.md
</pre>

<hr>

<h2>🔌 REST API</h2>

<h3>Authentication</h3>

<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/auth/register</code></td>
    <td>Register a new user</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/auth/login</code></td>
    <td>Authenticate a user</td>
  </tr>
  <tr>
    <td>PUT</td>
    <td><code>/api/auth/change-password</code></td>
    <td>Change password</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/auth/forgot-password</code></td>
    <td>Start password recovery</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/auth/reset-password</code></td>
    <td>Reset password</td>
  </tr>
</table>

<h3>Projects</h3>

<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>GET</td>
    <td><code>/api/projects</code></td>
    <td>Get projects</td>
  </tr>
  <tr>
    <td>GET</td>
    <td><code>/api/projects/:projectId</code></td>
    <td>Get a project</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/projects</code></td>
    <td>Create a project</td>
  </tr>
  <tr>
    <td>PUT</td>
    <td><code>/api/projects/:projectId</code></td>
    <td>Update a project</td>
  </tr>
  <tr>
    <td>DELETE</td>
    <td><code>/api/projects/:projectId</code></td>
    <td>Delete a project</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/projects/:projectId/members</code></td>
    <td>Add a project member</td>
  </tr>
  <tr>
    <td>DELETE</td>
    <td><code>/api/projects/:projectId/members/:userId</code></td>
    <td>Remove a project member</td>
  </tr>
</table>

<h3>Tasks</h3>

<table>
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>GET</td>
    <td><code>/api/tasks/project/:projectId</code></td>
    <td>Get project tasks</td>
  </tr>
  <tr>
    <td>POST</td>
    <td><code>/api/tasks</code></td>
    <td>Create a task</td>
  </tr>
  <tr>
    <td>PUT</td>
    <td><code>/api/tasks/:taskId</code></td>
    <td>Update a task</td>
  </tr>
  <tr>
    <td>DELETE</td>
    <td><code>/api/tasks/:taskId</code></td>
    <td>Delete a task</td>
  </tr>
</table>

<hr>

<h2>🔐 Authentication Flow</h2>

<pre>
User
 │
 ├── Register
 │      │
 │      ▼
 │   Express API
 │      │
 │      ▼
 │   Hash Password
 │      │
 │      ▼
 │   MongoDB
 │
 └── Login
        │
        ▼
     Express API
        │
        ▼
   Verify Password
        │
        ▼
     Generate JWT
        │
        ▼
  Browser localStorage
</pre>

<p>
  Authenticated requests send the JWT through the
  <code>Authorization</code> header.
</p>

<pre>
Authorization: Bearer &lt;token&gt;
</pre>

<hr>

<h2>⚙️ Local Development</h2>

<h3>Prerequisites</h3>

<ul>
  <li>Node.js</li>
  <li>npm</li>
  <li>Git</li>
  <li>MongoDB Atlas account or local MongoDB instance</li>
</ul>

<h3>1. Clone the repository</h3>

<pre>
git clone https://github.com/Shreyash90sin/ProjectFlow.git
cd ProjectFlow
</pre>

<h3>2. Backend</h3>

<pre>
cd backend
npm install
</pre>

<p>Create a <code>.env</code> file:</p>

<pre>
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
</pre>

<p>Start the development server:</p>

<pre>
npm run dev
</pre>

<p>The backend will run on:</p>

<pre>
http://localhost:5000
</pre>

<h3>3. Frontend</h3>

<p>Open another terminal:</p>

<pre>
cd frontend
npm install
npm run dev
</pre>

<p>The frontend will normally run on:</p>

<pre>
http://localhost:5173
</pre>

<hr>

<h2>☁️ Production Deployment</h2>

<h3>Backend — Render</h3>

<table>
  <tr>
    <td><strong>Root Directory</strong></td>
    <td><code>backend</code></td>
  </tr>
  <tr>
    <td><strong>Build Command</strong></td>
    <td><code>npm install</code></td>
  </tr>
  <tr>
    <td><strong>Start Command</strong></td>
    <td><code>npm start</code></td>
  </tr>
</table>

<p>
  Production backend:
  <br>
  <a href="https://projectflow-backend-esw0.onrender.com">
    https://projectflow-backend-esw0.onrender.com
  </a>
</p>

<h3>Frontend — Render</h3>

<table>
  <tr>
    <td><strong>Root Directory</strong></td>
    <td><code>frontend</code></td>
  </tr>
  <tr>
    <td><strong>Build Command</strong></td>
    <td><code>npm install &amp;&amp; npm run build</code></td>
  </tr>
  <tr>
    <td><strong>Publish Directory</strong></td>
    <td><code>dist</code></td>
  </tr>
</table>

<hr>

<h2>🔒 Security</h2>

<ul>
  <li>Passwords are hashed using bcryptjs.</li>
  <li>JWT is used for authentication.</li>
  <li>Protected routes require authentication.</li>
  <li>Secrets are stored using environment variables.</li>
  <li><code>.env</code> files are excluded from Git.</li>
  <li>MongoDB Atlas handles database authentication.</li>
</ul>

<p>
  <strong>Never commit your production credentials, JWT secret, or MongoDB connection string to GitHub.</strong>
</p>

<hr>

<h2>🚧 Future Improvements</h2>

<ul>
  <li>Kanban board</li>
  <li>Drag-and-drop tasks</li>
  <li>Task priorities</li>
  <li>Task assignments</li>
  <li>Project deadlines</li>
  <li>Notifications</li>
  <li>Activity timeline</li>
  <li>Advanced analytics</li>
  <li>File attachments</li>
  <li>Team workspaces</li>
  <li>Role-based permissions</li>
  <li>Dark mode</li>
  <li>Email notifications</li>
  <li>Automated testing</li>
  <li>CI/CD pipeline</li>
</ul>

<hr>

<h2>🎯 Project Goals</h2>

<p>
  ProjectFlow was built to demonstrate practical full-stack development,
  including frontend development, REST API design, database modeling,
  authentication, CRUD operations, cloud deployment, and production debugging.
</p>

<ul>
  <li>React frontend development</li>
  <li>REST API development</li>
  <li>Express backend architecture</li>
  <li>MongoDB data modeling</li>
  <li>JWT authentication</li>
  <li>Password security</li>
  <li>CRUD operations</li>
  <li>Frontend/backend integration</li>
  <li>Cloud database integration</li>
  <li>Production deployment</li>
</ul>

<hr>

<h2>👨‍💻 Author</h2>

<p>
  <strong>Shreyash Sharma</strong>
</p>

<p>
  GitHub:
  <a href="https://github.com/Shreyash90sin">
    github.com/Shreyash90sin
  </a>
</p>

<hr>

<p align="center">
  ⭐ If you found ProjectFlow interesting, consider giving the repository a star!
</p>
