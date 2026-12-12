# Answers

- **Name:** Niharika Saini
- **Email** (the one you applied with): nsaini0622@gmail.com
- **Phone** (optional): +91 8708005604

A few sentences each is plenty.

## 1. What did you need to research, and how did you do it?

      I researched how countertop shops calculate material requirements, measure exposed edges, and charge for fabrication, installation, and sink cutouts.
      I referred to online industry resources to understand common pricing methods and used this information to design a simplified quotation model suitable for the application.

      References:

      https://www.stonify.io/resources/industry-knowledge/pricing-methods

      https://www.stonify.io/resources/industry-knowledge/pricing-add-ons

      https://schillings.com/wp-content/uploads/Quickship-Countertop-Brochure.pdf

<!-- Include a link or two. -->


## 2. How did you decide what to charge for, and how?
      
      I divided the quotation into six main components: material, fabrication, installation, edge finishing, corner modifications, and sink cutouts.
      Material, fabrication, and installation costs are calculated per square foot, edge finishing per linear foot, and corner modifications and sink cutouts per operation.
      I used gross countertop area for material pricing because material removed during fabrication still contributes to the original material requirement.
      The pricing rates are illustrative and centralized so that they can be easily adjusted according to a shop's requirements.


## 3. How did you use AI? Where did it help, and how did you lead it?

      I used AI as a development assistant for exploring implementation approaches, generating code, troubleshooting technical issues, and preparing test cases.
      I organized the development into separate stages covering geometry, customization, pricing, persistence, and testing. I provided requirements for each stage and integrated the resulting changes into the existing application.
      The development process also involved resolving environment issues, understanding the calculation logic, and checking how different components worked together.


## 4. What would you ask an industry expert to check or improve this?

      I would ask an industry expert to review the pricing assumptions, material measurement methods, sink clearance requirements, and edge finishing calculations.
      I would also like to understand how actual countertop shops handle material waste, slab selection, seam placement, minimum order charges, and complex installations.
      Their feedback would help make the quotation process more accurate and practical.


## 5. What did you leave out, and what would you work on next?

      I prioritized the required countertop shapes, customization options, real-time pricing, and a straightforward quotation workflow.
      Advanced features such as freehand drawing, arbitrary angles, bumpouts, slab optimization, and multiple sink cutouts were left outside the current scope.
      My next priorities would be configurable pricing, more flexible drawing tools, individual corner customization, server-side pricing validation, and additional automated testing.


## How to run it

      Using Docker

      Prerequisites: Docker Desktop with Docker Compose.

      Extract the project and run the following command from the project directory:

      docker compose up --build

      Open http://localhost:5173.

      API documentation is available at http://localhost:5080/swagger.

      Without Docker

      Prerequisites:

      .NET SDK 8

      Node.js 20.19+ or 22.12+

      npm

      Terminal 1:

      cd backend/CounterQuote.Api
      dotnet restore
      dotnet run --urls "http://localhost:5080"

      Terminal 2:

      cd frontend
      npm ci
      npm run dev

      Open http://localhost:5173.

      The SQLite database is initialized during backend startup.

<!-- The exact steps from a fresh unzip, and anything we need to install. -->


## What we should know to evaluate it

      Start by creating a customer job and selecting a countertop shape.

      The application supports:
      Rectangle, L-shaped, and U-shaped layouts.
      Configurable dimensions and proportional visualization.
      Material selection.
      Individual edge selection and edge profiles.
      Corner modifications.
      Sink cutouts and placement validation.
      Real-time itemized pricing.
      Saving and reopening countertop configurations.
      Printable quotations.

      For a sample calculation, select a rectangular countertop measuring 120 × 25 inches, Quartz material, Bullnose finishing on edge E3, Square corners, and a 30 × 18-inch Undermount sink positioned at X = 45 and Y = 3.5 inches.
      The expected quotation is $1,783.33 using the current illustrative pricing rates.
      The application is intended as an estimation prototype. Pricing assumptions, sink placement restrictions, and simplified fabrication geometry would require further industry validation before production use.

<!-- What to try first, features we might miss, and known problems. -->


## Screenshots

Add 2–3 to your project and list them here.
1. Rectangle countertop and itemized quotation
2. L-shaped countertop with customized edges and corners
3. Saved U-shaped countertop quotation