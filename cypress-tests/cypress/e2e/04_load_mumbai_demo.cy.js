describe("Test Case 4: Load Mumbai Demo", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Loads Mumbai Western Line preloaded demo network", () => {
    // Click load demo button
    cy.contains("button", "Load Mumbai Demo").click();

    // Verify stats updated for 5 stations, 8 routes, ₹151.7 Crores original cost
    cy.get(".metrics-strip").within(() => {
      cy.contains("Stations").siblings(".metric-value").should("contain", "5");
      cy.contains("Track Routes").siblings(".metric-value").should("contain", "8");
      cy.contains("All Tracks Cost").siblings(".metric-value").should("contain", "₹151.7 Crores");
    });

    // Verify the list of connections is fully loaded in the options table
    cy.get(".panel").contains("h2", "All Track Options").parents(".panel").within(() => {
      cy.get("tbody tr").should("have.length", 8);
    });

    cy.log("successful");
  });
});
// successful
