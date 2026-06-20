# Railway Track Cost Reduction System — Cypress Tests

This directory contains E2E tests for the Railway Track Cost Reduction System.

## Test Cases Included (6 cases)

1. **Initial State Check**: Verifies that the dashboard cards and forms display zero/empty states initially.
2. **Add Stations**: Validates typing station names and clicking "+ Add" displays the chips correctly.
3. **Add Connections**: Validates selecting stations, typing costs, and clicking "Add Route" populates the "All Track Options" table.
4. **Load Mumbai Demo**: Verifies loading the pre-configured Western Line data correctly populates the stations, connections, and maps.
5. **Run Kruskal Optimizer**: Verifies that running the optimizer successfully constructs the MST, shows appropriate savings (e.g. ₹123 Crores), and lists the recommended routes.
6. **Validation and Error Handling**: Verifies validation alerts for duplicate routes, connecting a station to itself, running optimizer without enough stations, or entering invalid cost values.

## Prerequisites

1. Make sure the application is running locally:
   - Frontend should be on `http://localhost:3000`
   - Backend should be on `http://localhost:5001`
2. You must have Node.js installed.

## How to Run Tests

From the root directory:

```bash
# Navigate to the cypress-tests folder
cd cypress-tests

# To run tests headlessly in terminal:
npm run cypress:run

# To open the Cypress Test Runner GUI:
npm run cypress:open
```
