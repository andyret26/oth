describe("My Fist Test", () => {
  it("Visits osu-th", () => {
    cy.intercept("GET", "**/api/v1/player/min", [
      { id: 3191010, username: "Andy26" },
    ])
    cy.intercept("GET", "**/api/v1/tournament/player/3191010", [])
    cy.visit("/")

    cy.get(".search input").type("Andy26")

    cy.get('[data-cy="player-3191010"]').click()

  })
})