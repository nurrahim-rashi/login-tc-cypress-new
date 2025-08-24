describe("OrangeHRM - Login Feature", () => {
  const url =
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

  beforeEach(() => {
    cy.visit(url);
  });

  it("TC01 - Login with valid username & password", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.url().should("include", "/dashboard");
  });

  it("TC02 - Login with invalid username", () => {
    cy.get('input[name="username"]').type("wrongUser");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-alert-content-text").should("contain", "Invalid credentials");
  });

  it("TC03 - Login with invalid password", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('input[name="password"]').type("wrongPass");
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-alert-content-text").should("contain", "Invalid credentials");
  });

  it("TC04 - Login with empty username", () => {
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-input-field-error-message").should("contain", "Required");
  });

  it("TC05 - Login with empty password", () => {
    cy.get('input[name="username"]').type("Admin");
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-input-field-error-message").should("contain", "Required");
  });

  it("TC06 - Login with both fields empty", () => {
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-input-field-error-message").should("contain", "Required");
  });

  it("TC07 - Verify password field is masked", () => {
    cy.get('input[name="password"]').should("have.attr", "type", "password");
  });

  it("TC08 - Verify login page logo is visible", () => {
    cy.get("img[alt='company-branding']").should("be.visible");
  });

  it("TC09 - Verify user cannot login with SQL injection attempt", () => {
    cy.get('input[name="username"]').type("Admin' OR '1'='1");
    cy.get('input[name="password"]').type("admin123");
    cy.get('button[type="submit"]').click();
    cy.get(".oxd-alert-content-text").should("contain", "Invalid credentials");
  });

  it("TC10 - Verify URL is correct on login page", () => {
    cy.url().should("include", "/auth/login");
  });
});
