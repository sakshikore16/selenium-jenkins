describe("Test Case 6: Validation Checks", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Handles validation and edge case errors gracefully", () => {
    // Try to run optimizer with no stations or routes
    cy.contains("button", "Run Optimizer").should("be.disabled");

    // Stub window.alert to inspect warning messages
    const alertStub = cy.stub();
    cy.on("window:alert", alertStub);

    // Add only 1 station and verify Step 2 form is not showing
    cy.get("input#stationName").type("Andheri");
    cy.get("form").contains("button", "+ Add").click();
    cy.contains("Add at least 2 stations first.").should("be.visible");

    // Add another station so the form appears
    cy.get("input#stationName").type("Borivali");
    cy.get("form").contains("button", "+ Add").click();

    // Attempt to connect a station to itself
    cy.get("select#source").select("Andheri");
    cy.get("select#destination").select("Andheri");
    cy.get("input#cost").type("50000000");
    cy.contains("button", "Add Route").click().then(() => {
      expect(alertStub.getCall(0)).to.be.calledWith("Please pick two different stations.");
    });

    // Add valid connection
    cy.get("select#source").select("Andheri");
    cy.get("select#destination").select("Borivali");
    cy.get("input#cost").type("100000000");
    cy.contains("button", "Add Route").click();

    // Try adding the exact same route again (duplicate check)
    cy.get("select#source").select("Andheri");
    cy.get("select#destination").select("Borivali");
    cy.get("input#cost").type("120000000");
    cy.contains("button", "Add Route").click().then(() => {
      expect(alertStub.getCall(1)).to.be.calledWith("This track route is already added.");
    });

    cy.log("successful");
  });
});
// successful
