describe("Test Case 3: Add Connection Routes", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Adds connection routes with construction costs", () => {
    // Need at least 2 stations to show ConnectionForm
    cy.get("input#stationName").type("Dadar");
    cy.get("form").contains("button", "+ Add").click();
    cy.get("input#stationName").type("Kurla");
    cy.get("form").contains("button", "+ Add").click();

    // Fill the connection form
    cy.get("select#source").select("Dadar");
    cy.get("select#destination").select("Kurla");
    cy.get("input#cost").type("150000000"); // ₹15 Crores
    cy.contains("button", "Add Route").click();

    // Verify the connection table has the route
    cy.get("table").should("contain", "Dadar").and("contain", "Kurla").and("contain", "15,00,00,000");

    // Dashboard metrics should update
    cy.get(".metrics-strip").within(() => {
      cy.contains("Track Routes").siblings(".metric-value").should("contain", "1");
      cy.contains("All Tracks Cost").siblings(".metric-value").should("contain", "₹15 Crores");
    });

    cy.log("successful");
  });
});
// successful
