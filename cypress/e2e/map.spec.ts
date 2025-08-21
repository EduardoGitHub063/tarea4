describe('Mapbox', () => {
  it('debe mostrar alerta al hacer click en marker', () => {
    cy.visit('/');
    cy.get('mgl-marker').click();
    cy.on('window:alert', (text) => {
      expect(text).to.contains('Has hecho click en el marker!');
    });
  });
});
