describe("Test Case 1: Initial State Checks", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Verifies initial dashboard and empty state", () => {
    // Check page title or headers
    cy.contains("Railway Track Cost Reduction").should("be.visible");

    // Dashboard metrics should start at 0 or empty state
    cy.get(".metrics-strip").within(() => {
      cy.contains("Stations").siblings(".metric-value").should("contain", "0");
      cy.contains("Track Routes").siblings(".metric-value").should("contain", "0");
      cy.contains("All Tracks Cost").siblings(".metric-value").should("contain", "—");
      cy.contains("Best Plan Cost").siblings(".metric-value").should("contain", "—");
      cy.contains("You Save").siblings(".metric-value").should("contain", "—");
    });

    // The optimization button should be disabled when there are no routes
    cy.contains("button", "Run Optimizer").should("be.disabled");

    cy.log("successful");
  });
});
// successful
