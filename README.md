
# Advanced Full Stack Game Store Project

## General Description
This project is an advanced e-commerce system for inventory management and purchasing games, combining cutting-edge technologies on both client and server sides. The system provides a user-friendly, responsive, and secure interface, enabling user registration, login, shopping cart, dynamic product catalog management, category management, personalized area, and an admin dashboard for inventory and category management.

## Main Technologies

### Frontend
- **React** – Modern, dynamic, and responsive user interface.
- **Redux** – Global state management, including shopping cart, users, and admin permissions.
- **React Router** – Smooth navigation between site pages.
- **Axios** – Communication with the backend API.
- **Bootstrap** – Responsive and user-friendly design.

### Backend
- **ASP.NET Core (C#)** – Advanced, secure, and efficient API development.
- **Entity Framework Core** – Database operations with SQL Server.
- **SQL Server** – Data storage: users, games, categories, purchases, shopping cart details, and more.
- **DTO/BL/DAL** – Layered architecture: Data Access Layer, Business Logic, Data Transfer Objects.

## Main Functionality

### Users
- Registration with credit card validation.
- Login with password authentication.
- Personal area with user details, purchase history, and shopping cart.
- Admin permissions (access to inventory and category management).

### Products & Categories
- View game catalog by categories.
- Search games by category or name.
- Add, edit, and delete games and categories (admin dashboard).

### Shopping Cart & Purchase
- Add and remove games from the cart.
- Real-time quantity and price updates.
- Secure purchase process.
- Save purchase history.

### Backend – API
- User management: registration, login, update, and delete.
- Game and category management: full CRUD operations.
- Purchase and shopping cart management.
- Security: Scoped Services, data validation.

## Project Structure
- **myproject-react/** – Client side (React)
  - `src/components/` – UI components: registration, login, shopping cart, game/category management, personal area, and more.
  - `src/axios/` – API calls.
  - `src/myContex.js` – Global state management.
  - `public/` – Static files and design.
- **server/** – Server side (ASP.NET Core)
  - `Controllers/` – API controllers for each entity (games, categories, users, purchases).
  - `BL/` – Business logic.
  - `DAL/` – Database access.
  - `DTO/` – Data transfer objects.
  - `server/` – Configuration files, server startup.

## Professional Highlights
- Complete separation between client and server.
- Use of DTOs to prevent exposure of sensitive data.
- Security: data validation, admin permissions.
- Performance: dynamic loading, data refresh, Redux usage.
- User experience: responsive design, easy navigation, error and success messages.

## Installation & Running Instructions

### Client Side
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run:
   ```bash
   npm start
   ```

### Server Side
1. Set up the SQL Server database.
2. Run the server:
   - Open `server.sln` in Visual Studio.
   - Build and run.

## Main Flowchart
1. User registers/logs in.
2. Browses the game catalog, adds to cart.
3. Makes a purchase – data is saved in the database.
4. Admin can add/edit/delete games and categories.

## Summary
The system was developed with emphasis on security, performance, user experience, and layer separation. The integration of advanced technologies enables dynamic, secure, and user-friendly inventory and purchase management.
