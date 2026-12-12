# RentalCar

RentalCar is a modern car rental web application built with Next.js and TypeScript. It allows users to explore available vehicles, find cars using advanced filters, view detailed vehicle information, and submit rental booking requests.

## Features

- **Home Page** — An introductory landing page with a hero section and navigation to the car catalog.
- **Car Catalog** — Browse available vehicles retrieved from the backend API.
- **Brand Filtering** — Find vehicles by manufacturer.
- **Price Filtering** — Filter cars by the selected rental price.
- **Mileage Filtering** — Search for vehicles using minimum and maximum mileage values.
- **Combined Filters** — Apply multiple filtering criteria simultaneously.
- **Pagination** — Load additional vehicles without reloading the page.
- **Car Details** — View comprehensive information about each vehicle, including specifications, features, rental conditions, and location.
- **Booking Form** — Submit a rental request directly through the application.
- **Form Validation** — Validate booking form fields using Formik and Yup.
- **Notifications** — Receive feedback about successful booking submissions and errors.
- **Loading Indicators** — Display loading states during asynchronous operations.
- **Empty States** — Show helpful messages when no vehicles match the selected filters.
- **Error Handling** — Handle API and data-fetching errors.

## Technologies

- **Next.js** — React framework with App Router.
- **React** — Component-based user interface.
- **TypeScript** — Static typing.
- **TanStack Query** — Server-state management, data fetching, caching, and infinite queries.
- **Axios** — HTTP requests to the backend API.
- **CSS Modules** — Component-scoped styling.
- **Formik** — Form state management.
- **Yup** — Form validation.
- **ESLint** — Code quality and consistency.

## Installation

### Prerequisites

- Node.js
- npm

### Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Flex379/rental-car.git
   ```

2. Navigate to the project directory:

   ```bash
   cd rental-car
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and visit:

   ```text
   http://localhost:3000
   ```

### Production Build

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## Usage

1. Open the application and explore the home page.
2. Navigate to the Catalog page.
3. Browse the available vehicles.
4. Use the filters to search by brand, rental price, and mileage.
5. Click **Search** to apply the selected filters or **Clear** to reset them.
6. Click **Load More** to browse additional vehicles.
7. Select **Read More** to open a vehicle's detailed information.
8. Review the vehicle specifications, features, and rental conditions.
9. Complete the booking form with the required information.
10. Submit your rental request and wait for the confirmation notification.

## Backend API

The application integrates with the RentalCar backend API to retrieve vehicle data, filtering options, and process booking requests.

API Documentation:  
https://car-rental-api.goit.study/api-docs/

## Project Structure

```text
src/
├── app/          # Application routes and layouts
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks
├── lib/          # Shared libraries and configuration
├── services/     # API services
├── store/        # Application state management
└── types/        # TypeScript interfaces and types

public/           # Static assets
```

## Author

**Ilya Kobchenko**

- GitHub: https://github.com/Flex379
- LinkedIn: https://www.linkedin.com/in/ilii-kobchenko/

---

Developed with Next.js, React, and TypeScript.
