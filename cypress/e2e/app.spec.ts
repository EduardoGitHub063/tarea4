describe('App general', () => {
  it('debe cargar la página principal', () => {
    cy.visit('/');
    cy.contains('Hello, tarea4');
  });

  it('debe mostrar el componente animado', () => {
    cy.get('app-animated-card').should('exist');
  });
});
