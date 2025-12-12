describe('Authentication Flow', () => {
  const testUser = {
    email: `test${Date.now()}@example.com`,
    password: 'password123',
    name: 'Test User',
  };

  beforeEach(() => {
    cy.visit('/');
  });

  it('should redirect to login page when not authenticated', () => {
    cy.url().should('include', '/auth/login');
  });

  it('should display validation error for invalid email', () => {
    cy.visit('/auth/login');
    cy.get('input[name="email"]').type('invalid-email');
    cy.get('input[name="password"]').type('password');
    cy.get('button[type="submit"]').click();
    cy.get('input[name="email"]:invalid').should('exist');
  });

  it('should navigate to signup page', () => {
    cy.visit('/auth/login');
    cy.contains('Sign up').click();
    cy.url().should('include', '/auth/signup');
  });

  it('should successfully register a new user', () => {
    cy.visit('/auth/signup');
    cy.get('input[name="name"]').type(testUser.name);
    cy.get('input[name="email"]').type(testUser.email);
    cy.get('input[name="password"]').type(testUser.password);
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/profile', { timeout: 10000 });
  });

  it('should display error for duplicate email registration', () => {
    cy.visit('/auth/signup');
    cy.get('input[name="email"]').type(testUser.email);
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    cy.contains(/already exists/i, { timeout: 5000 });
  });

  it('should successfully login with valid credentials', () => {
    cy.visit('/auth/login');
    cy.get('input[name="email"]').type(testUser.email);
    cy.get('input[name="password"]').type(testUser.password);
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/profile', { timeout: 10000 });
  });

  it('should display error for invalid credentials', () => {
    cy.visit('/auth/login');
    cy.get('input[name="email"]').type('wrong@example.com');
    cy.get('input[name="password"]').type('wrongpassword');
    cy.get('button[type="submit"]').click();
    
    cy.contains(/invalid/i, { timeout: 5000 });
  });

  it('should update profile information', () => {
    cy.visit('/auth/login');
    cy.get('input[name="email"]').type(testUser.email);
    cy.get('input[name="password"]').type(testUser.password);
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/profile');
    cy.contains('Edit Profile').click();
    
    cy.get('input[name="homeCity"]').type('San Francisco');
    cy.get('select[name="skillLevel"]').select('intermediate');
    cy.get('input[name="preferredPlayTimes"]').type('Evenings');
    cy.get('textarea[name="bio"]').type('I love playing!');
    
    cy.get('button[type="submit"]').click();
    cy.contains(/updated successfully/i, { timeout: 5000 });
    
    cy.contains('San Francisco');
    cy.contains('intermediate');
  });

  it('should logout successfully', () => {
    cy.visit('/auth/login');
    cy.get('input[name="email"]').type(testUser.email);
    cy.get('input[name="password"]').type(testUser.password);
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/profile');
    cy.contains('Logout').click();
    
    cy.url().should('include', '/auth/login');
  });
});
