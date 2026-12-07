describe('Agencia de viajes Rumbo', () => {
  it('filtra por país y recupera el catálogo al borrar la búsqueda', () => {
    cy.visit('/')
    cy.contains('h3', 'París').should('be.visible')
    cy.get('input[type="search"]').type('japon')
    cy.contains('h3', 'Tokio').should('be.visible')
    cy.contains('h3', 'París').should('not.exist')

    cy.get('input[type="search"]').clear()
    cy.contains('h3', 'París').should('be.visible')
  })

  it('consulta los vuelos y hoteles de un destino y vuelve al catálogo', () => {
    cy.visit('/')
    cy.get('a[aria-label="Ver opciones para París"]').click()
    cy.location('pathname').should('eq', '/destinos/paris')
    cy.contains('h1', 'París').should('be.visible')
    cy.contains('h3', 'Air France').should('be.visible')
    cy.contains('h3', 'Hôtel Jardin du Marais').should('be.visible')

    cy.contains('a', 'Volver a destinos').click()
    cy.location('pathname').should('eq', '/')
    cy.contains('h2', 'Explora destinos').should('be.visible')
  })

  it('confirma una compra simulada y comprueba la disponibilidad del asiento', () => {
    cy.visit('/destinos/paris')
    cy.contains('article', 'Air France').within(() => {
      cy.contains('button', 'Simular compra').click()
      cy.contains('button', 'Confirmar simulación').should('be.disabled')
      cy.get('input[aria-label="Asiento 12A"]').check()
      cy.contains('button', 'Confirmar simulación').click()
      cy.contains('Compra simulada confirmada.').should('be.visible')
      cy.contains('Asientos 12A · Total $819.000').should('be.visible')
      cy.contains('7 asientos').should('be.visible')

      cy.contains('button', 'Simular compra').click()
      cy.get('input[aria-label="Asiento 12A, ocupado"]').should('be.disabled')
    })
  })

  it('cancela una compra y puede volver a seleccionar el asiento', () => {
    cy.visit('/destinos/roma')
    cy.contains('article', 'Iberia').within(() => {
      cy.contains('button', 'Simular compra').click()
      cy.get('input[aria-label="Asiento 12A"]').check()
      cy.contains('button', 'Cancelar').click()
      cy.contains('Compra simulada confirmada.').should('not.exist')
      cy.contains('4 asientos').should('be.visible')

      cy.contains('button', 'Simular compra').click()
      cy.get('input[aria-label="Asiento 12A"]').should('be.enabled').and('not.be.checked')
      cy.contains('button', 'Confirmar simulación').should('be.disabled')
    })
  })
})
