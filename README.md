# Countertop Quote Tool

A full-stack countertop design and quotation application that enables countertop shops to configure countertop layouts, customize fabrication options, and generate transparent, itemized price estimates.

Developed as part of the StoneApp Software Engineer – Full Stack (AI) take-home assignment.

## Overview

The application provides an interactive workspace where users can configure countertop dimensions, visualize the resulting geometry, select materials and fabrication options, and receive a real-time quotation.

The objective is to simplify the initial countertop estimation process while making pricing assumptions and calculations transparent.

## Features

### Interactive Countertop Designer

- Rectangle, L-shaped, and U-shaped countertop layouts.
- Configurable dimensions in inches.
- Proportional SVG-based drawing.
- Real-time area and perimeter calculations.
- Dimension validation and visual feedback.

### Countertop Customization

- Granite, Quartz, and Marble material options.
- Eased, Beveled, Bullnose, and Ogee edge profiles.
- Individual selection of finished edges.
- Square, Rounded, and Clipped outside corners.
- Adjustable corner radius.
- Undermount, Drop-in, and Farmhouse sink options.
- Configurable sink dimensions and positioning.
- Sink placement validation.

### Real-Time Pricing

- Material charges based on gross countertop area.
- Fabrication and installation charges.
- Edge finishing charges based on selected linear footage.
- Corner modification charges.
- Sink cutout charges.
- Itemized quotation breakdown.
- Currency formatting in USD.

### Job Management

- Create and open customer jobs.
- Save countertop configurations.
- Store itemized quotation snapshots.
- Restore saved configurations when reopening jobs.
- Display saved and unsaved changes.
- Handle API request failures.

### Additional Features

- Responsive desktop, tablet, and mobile layouts.
- Print-friendly quotations.
- Browser-based PDF export.
- Automated geometry, pricing, and customization tests.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| State Management | React Hooks |
| Server State | TanStack React Query |
| Routing | React Router |
| Visualization | SVG |
| Styling | CSS |
| Backend | ASP.NET Core Web API (.NET 8) |
| ORM | Entity Framework Core |
| Database | SQLite |
| API Documentation | Swagger / OpenAPI |
| Frontend Testing | Vitest |
| Backend Testing | xUnit |
| Containerization | Docker and Docker Compose |

## Application Architecture

```text
React + TypeScript Frontend
           |
           v
Configuration and Drawing Components
           |
           v
Geometry and Pricing Utilities
           |
           v
REST API / TanStack React Query
           |
           v
ASP.NET Core Web API
           |
           v
Entity Framework Core
           |
           v
SQLite Database
```

Geometry, customization, and pricing logic are separated from presentation components to improve maintainability and testability.

## Project Structure

```text
counter-quote/
├── backend/
│   ├── CounterQuote.Api/
│   │   ├── Controllers/
│   │   ├── Data/
│   │   ├── Models/
│   │   ├── Migrations/
│   │   └── Program.cs
│   └── CounterQuote.Api.Tests/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── utils/
│   │   ├── api.ts
│   │   └── main.tsx
│   └── package.json
├── docs/
│   ├── screenshots/
│   ├── ASSIGNMENT.md
│   └── RESEARCH.md
├── docker-compose.yml
├── DEVELOPMENT.md
├── ANSWERS.md
└── README.md
```

## Getting Started

### Option 1: Run with Docker

Prerequisites:

- Docker Desktop or Docker Engine with Docker Compose.
- Docker must be running.

From the extracted project directory:

```bash
docker compose up --build
```

Open:

- Application: http://localhost:5173
- Swagger API documentation: http://localhost:5080/swagger

To stop the application:

```bash
docker compose down
```

### Option 2: Run Locally

Prerequisites:

- .NET SDK 8
- Node.js 20.19+ or 22.12+
- npm

Open two terminals from the project root.

Terminal 1 — Backend:

```bash
cd backend/CounterQuote.Api
dotnet restore
dotnet run --urls "http://localhost:5080"
```

Terminal 2 — Frontend:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173.

Use either Docker or the local setup, not both simultaneously.

The backend automatically applies committed database migrations during startup. SQLite does not require a separate database server.

## How to Use

1. Create a new customer job or open an existing job.
2. Select a countertop shape.
3. Enter countertop dimensions.
4. Choose a material.
5. Select an edge profile and the edges to finish.
6. Configure corner treatments.
7. Select and position a sink cutout.
8. Review the drawing and itemized quotation.
9. Save the quotation.
10. Reopen the job to retrieve the saved configuration.
11. Use Print / Save as PDF to export an estimate.

## Geometry Calculations

All input dimensions are expressed in inches.

The application constructs a polygon representing the selected countertop shape and uses the shoelace formula to calculate its area.

Square feet = Area in square inches / 144

Linear feet = Length in inches / 12

Net surface area accounts for valid sink openings and material removed by modified outside corners.

The gross area is used for material, fabrication, and installation pricing in this prototype.

## Pricing Model

The quotation consists of:

- Material cost
- Fabrication cost
- Edge finishing cost
- Corner modification cost
- Sink cutout cost
- Installation cost

The pricing rates are illustrative USD values informed by countertop industry pricing practices. They are not a verified commercial rate card.

See [Research and Pricing Decisions](docs/RESEARCH.md) for detailed assumptions, references, and an example calculation.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/jobs | Retrieve all jobs |
| GET | /api/jobs/{id} | Retrieve an individual job |
| POST | /api/jobs | Create a new job |
| PUT | /api/jobs/{id} | Update a job and its quotation |

## Database Persistence

The existing Job model is extended to store:

- Customer information
- Selected material
- Countertop configuration JSON
- Itemized quotation JSON
- Estimated total
- Currency
- Last saved timestamp

Entity Framework Core migrations manage database schema changes.

JSON-based storage was selected to keep the prototype flexible without introducing unnecessary relational complexity.

## Testing

Frontend:

```bash
cd frontend
npm ci
npm test
npm run build
```

Backend, from the project root:

```bash
cd backend
dotnet test
```

Stop the running backend before compiling or testing on Windows to avoid locked executable and DLL files.

Docker backend tests:

```bash
docker compose stop api
docker compose run --rm api dotnet test ..
```

The frontend test suite covers geometry calculations, pricing calculations, edge selection, corner modifications, sink validation, and invalid dimensions.

## Screenshots

### Rectangle Countertop and Itemized Quotation

![Rectangle quotation](docs/screenshots/01-rectangle-quote.png)

### L-Shaped Countertop Customization

![L shape customization](docs/screenshots/02-l-shape-customization.png)

### Saved U-Shaped Countertop

![Saved U shape quotation](docs/screenshots/03-u-shape-saved-quote.png)

## Known Limitations

- Only predefined rectangle, L-shaped, and U-shaped layouts are supported.
- Freehand drawing, arbitrary angles, and bumpouts are outside the current scope.
- Corner treatments apply to all outside corners.
- Sink placement is restricted to the main horizontal countertop section.
- Farmhouse sink geometry is simplified.
- Finished edge pricing uses nominal straight-edge lengths.
- Slab nesting, material waste, seam placement, and minimum order charges are not modeled.
- Pricing is calculated on the frontend and is not independently verified by the backend.
- Pricing rates are illustrative rather than shop-specific.
- Authentication, multi-user editing, and production-level authorization are not included.
- PDF export uses the browser's native print functionality.

## Future Improvements

- Arbitrary polygon drawing and draggable vertices.
- Multiple countertop sections and sink cutouts.
- Individual corner customization.
- Slab optimization and waste estimation.
- Configurable shop-specific pricing.
- Server-side pricing validation.
- Quote versioning and audit history.
- Automated end-to-end browser tests.

## Author

Niharika Saini

Developed for the StoneApp Software Engineer – Full Stack (AI) take-home assignment.