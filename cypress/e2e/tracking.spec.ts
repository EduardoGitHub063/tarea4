describe('Tracking', () => {
  it('debe incrementar contador al hacer click en botón', () => {
    cy.visit('/');
    cy.get('button[trackingTag="boton1"]').click();
    cy.contains('boton1: 1');
  });

  it('debe incrementar contador al hacer click en div', () => {
    cy.visit('/');
    cy.get('div[trackingTag="div1"]').click();
    cy.contains('div1: 1');
  });
});
