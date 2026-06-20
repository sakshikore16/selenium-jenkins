describe("Test Case 5: Run Kruskal Optimizer", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Runs Kruskal Optimizer and verifies MST result and savings", () => {
    // Load the demo network first
    cy.contains("button", "Load Mumbai Demo").click();

    // Run the optimizer
    cy.contains("button", "Run Optimizer").click();

    // Verify calculations
    cy.get(".metrics-strip").within(() => {
      cy.contains("Best Plan Cost").siblings(".metric-value").should("contain", "₹28.7 Crores");
      cy.contains("You Save").siblings(".metric-value").should("contain", "₹123 Crores");
    });

    // Check summary box
    cy.get(".panel-result").within(() => {
      cy.contains("Recommended Tracks").should("be.visible");
      cy.contains("₹28,70,00,000").should("be.visible");
    });

    // Verify Technical Details step execution log is populated
    cy.contains("Technical Details — Kruskal Algorithm Steps").click();
    cy.get(".tech-body").should("be.visible");
    cy.contains("h4", "3 — Select or skip").parent().find(".mono-list")
      .should("contain", "Build track:");

    cy.log("successful");
  });
});
// successful
