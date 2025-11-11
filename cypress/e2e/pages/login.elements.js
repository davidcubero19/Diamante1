export class LoginElements{
    static get textboxes(){
        return{
            get username(){
                return cy.get('#P9999_USERNAME');
            },
            get password(){
                return cy.get('#P9999_PASSWORD')
            }
        }
    }

    static get buttons(){
        return{
            get login(){
                return cy.get('#B2147485257273425')
            }
        }
    }
}