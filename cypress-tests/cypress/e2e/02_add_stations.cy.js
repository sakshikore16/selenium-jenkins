describe("Test Case 2: Add Stations", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Adds stations successfully and displays chips", () => {
    // Add first station
    cy.get("input#stationName").type("Mumbai Central");
    cy.get("form").contains("button", "+ Add").click();

    // Verify it is listed in chips
    cy.get(".chip-row").should("contain", "Mumbai Central");
    cy.get(".metrics-strip").within(() => {
      cy.contains("Stations").siblings(".metric-value").should("contain", "1");
    });

    // Add second station
    cy.get("input#stationName").type("Bandra");
    cy.get("form").contains("button", "+ Add").click();

    cy.get(".chip-row").should("contain", "Bandra");
    cy.get(".metrics-strip").within(() => {
      cy.contains("Stations").siblings(".metric-value").should("contain", "2");
    });

    cy.log("successful");
  });
});
// successful
