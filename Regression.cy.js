describe('To create a profile', () => {

    before(() => {
    cy.visit('https://rockbank.iehub.network/');
    cy.get('#email').type('kalyani@iehub.org');
    cy.get('#password').type('Sit@12345');
    cy.contains('Sign In').click();
    })

   
    
   it('should create a profile', () => {
    cy.contains(' Standard Search ').click()   
    cy.get('#home-search').type('jan-uat49');
    cy.get('#basic-addon1 img').click();
    cy.wait(1000);
    cy.get('button:contains(" Add new profile ")').click()
    cy.wait(2000); 
    //cy.get('div.col-6.mb-2 p.mb-0').contains('Account Type: ').closest('.row.align-items-center').find('.form-select.py-2.rounded-custom').select('Home Shopping - Catalogue')
    cy.get('div.col-6.mb-2 p.mb-0').contains('Title: ').closest('.row.align-items-center').find('.form-select.py-2.select-input-custom-primary').select('Miss')
    cy.get('#scrollTo_profile-debtor1FirstName').type('kalyani ');
    cy.get('#scrollTo_profile-debtor1LastName').type('Narla');
    cy.get('#scrollTo_profile_dateOfBirth').eq(0).type('2002-02-19');
    cy.get('#scrollTo_profile-emailAddress').type('iehub.kalyani+jan-uat49@gmail.com')
    cy.get('#scrollTo_profile-buildingNumber').type('12/A')
    cy.get('#scrollTo_profile-buildingName').type('srinivasa')
    cy.get('#scrollTo_profile-streetName').type('balanagar')
    cy.get('#scrollTo_profile-postTown').type('secunderabad')
    cy.get('#scrollTo_profile-state').type('India');
    cy.get('#scrollTo_profile-postCode').type('ba11aa');
    cy.get('div.col-6.mb-2 p.mb-0').contains('Housing Tenure: ').closest('.row.align-items-center').find('.form-select.py-2.select-input-custom-primary').select('Living with parents')
    cy.get('div.col-6.mb-2 p.mb-0').contains('Employment Status: ').closest('.row.align-items-center').find('.form-select.py-2.select-input-custom-primary.mb-2').select('Part Time')
    cy.get('#scrollTo_profile-mobileNumber').type('8756932410')
    cy.get('#scrollTo_profile-landlineNumber').type('01577493587')
    cy.get('#scrollTo_profile-debtor2Name').type('iehub');
    cy.get('input#scrollTo_profile_dateOfBirth').eq(1).type('2001-01-01'); //Use nth-of-type or .eq()
    cy.get('div.col-6.mb-2 p.mb-0').contains("Partner's Employment Status: ").closest('.row.align-items-center').find('.form-select.py-2.select-input-custom-primary.mb-2').select('Unemployed')
    cy.get('.col-auto.border.border-1').eq(0).click();
    cy.wait(1000);
    cy.contains('Dependant Children Under 16').parent().next().find('select').select('2');
    cy.get('.border-0.form-control.form-control-hover.mb-2').eq(0).type('2024-02-04');
    cy.get('.border-0.form-control.form-control-hover.mb-2').eq(1).type('2022-09-08');
    cy.contains('Dependant Children 16 - 18: ').parent().next().find('select').select('1');
    cy.get('.border-0.form-control.form-control-hover.mb-2').eq(2).type('2008-06-15');
    cy.contains('Not including you (or your partner if a joint budget)').parent().next().find('select').select('2');

    cy.get('div.row.align-items-center').find('div.col-6 p').should('contain.text', 'Total number of people in household');
    cy.get('div.row.align-items-center').find('div.col-6 p').filter(':contains("7")') // Only selects elements containing '7'
    .should('have.length', 1); 

    cy.contains('Number of Vehicles in Household: ').parent().next().find('select').select('3');
    cy.wait(1000);

    cy.get('.btn-invite').click();

    cy.get('#staticBackdropLabel').should('contain.text', 'Confirmation') // Verify the title
    
    cy.get('.modal-content:visible').should('contain.text',
      'Please note that the Income & Expense form has only been saved and not sent to the Customer. Please press Submit button if you wish to send the information to the Customer.'
    )
  .find('button.btn-primary')
  .click({force: true});

  cy.wait(4000);

    //cy.intercept('POST', 'ie-cred-cust-sharing**').as('createIE')

cy.get('.modal-new-customer-create.show')
  .find('.modal-footer button.btn-primary')
  .should('be.visible')
  .click()



   /* cy.get('div.modal.modal-new-customer-create.fade.show').find('button.btn.btn-primary').should('be.visible')   // Ensure the button is visible
    .scrollIntoView()       // Scroll to the button if needed
    .wait(1000)             // Wait for modal animation to complete
    .click();   */            // Click the button
    
    cy.wait(2000);
    
  
    

    
        //To click on Income tab and open Earnings section and accordion
       cy.get('.titleOpt:contains("Income")').click({force: true});
        cy.wait(1000)
        
        cy.contains('h4', 'Earnings') // Find heading
        .closest('.row.align-items-center') // Move up to accordion container
        .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
        .should('be.visible') // Ensure it's visible
        .click({ force: true }); // Click to expand
      
        //Salary field*****************
      
        cy.get('div.col-3 p.mb-1').contains('Salary').then(cy.log);
        cy.get('div.col-4 input.currency-input').eq(0).type(1000);
      
        /*cy.get('div.col-3 p.mb-1').contains('Salary')
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Salary Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('One month Salary', { force: true })
        cy.wait(2000)
        cy.get('#noteModalIncome > .modal-dialog > .modal-content > .modal-header > .btn-close') // Find close button (forward traversal)
        .click();
        cy.wait(2000);
      
        cy.get('div.col-3 p.mb-1').contains('Salary')
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Salary Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('One month Salary', { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-secondary') // Find Discard button
            .click();
            cy.wait(1000);*/
      
       cy.get('div.col-3 p.mb-1').contains('Salary')
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Salary Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('One month Salary', { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
      
      //Partner salary field***************
      
        cy.contains("Partner's Salary").closest('.row.gx-2.align-items-start')
        .find('div.col-4 input.currency-input').type(1);
      
        cy.get('div.col-3 p.mb-1').contains("Partner's Salary")
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Salary Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('partners Salary', { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button 
            .click();
      
        //Other Earnings**************
        cy.contains('Other Earnings (Including self employment)').closest('.row.gx-2.align-items-start')
        .find('div.col-4 input.currency-input').type(2);
      
        cy.get('div.col-3 p.mb-1').contains('Other Earnings (Including self employment)')
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Other Earnings (Including self employment) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Earnings', { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
      
        //Benefits Section
        cy.contains('h4', 'Benefits') // Find heading
        .closest('.row.align-items-center') // Move up to accordion container
        .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
        .should('be.visible') // Ensure it's visible
        .click({ force: true }); // Click to expand
      
      // Universal credit******
      cy.contains('Universal Credit').closest('.row.gx-2.align-items-start')
        .find('div.col-4 input.currency-input').type(3);
      
        cy.get('div.col-3 p.mb-1').contains('Universal Credit')
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', 'Universal Credit Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Universal Credit', { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
      
      //Jobseeker's Allowance (Income)*************
      cy.contains("Jobseeker's Allowance (Income)").closest('.row.gx-2.align-items-start')
        .find('div.col-4 input.currency-input').type(4);
      
        cy.get('div.col-3 p.mb-1').contains("Jobseeker's Allowance (Income)")
        .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
        cy.get('div.modal-header').contains('h1', "Jobseeker's Allowance (Income) Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type("Jobseeker's Allowance (Income)", { force: true })
        cy.wait(1000)
        cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
      
      //Jobseeker's Allowance (Contibution)*************
      cy.contains("Jobseeker's Allowance (Contribution)").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(5);
      
      cy.get('div.col-3 p.mb-1').contains("Jobseeker's Allowance (Contribution)")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Jobseeker's Allowance (Contribution) Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type("Jobseeker's Allowance (Contibution)" , { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      
      //Income Support*************
      cy.contains("Income Support").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(7);
      
      cy.get('div.col-3 p.mb-1').contains("Income Support")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Income Support Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Income Support', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Working Tax Credit*************
    /*  cy.contains("Working Tax Credit").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(8);
      
      cy.get('div.col-3 p.mb-1').contains("Working Tax Credit")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Working Tax Credit Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Working Tax Credit', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Child Tax Credit*************
      cy.contains("Child Tax Credit").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(9);
      
      cy.get('div.col-3 p.mb-1').contains("Child Tax Credit")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Child Tax Credit Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Child Tax Credit', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();*/
      
      //Child Benefit*************
      cy.contains("Child Benefit").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(9);
      
      cy.get('div.col-3 p.mb-1').contains("Child Benefit")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Child Benefit Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Child Benefit', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Employment & Support Allowance or Statutory Sick Pay*************
      cy.contains("Employment & Support Allowance or Statutory Sick Pay").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(10);
      
      cy.get('div.col-3 p.mb-1').contains("Employment & Support Allowance or Statutory Sick Pay")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Employment & Support Allowance or Statutory Sick Pay Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Employment & Support Allowance or Statutory Sick Pay', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Disability Benefits (DLA/PIP/AA)*************
      cy.contains("Disability Benefits (DLA/PIP/AA)").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(11);
      
      cy.get('div.col-3 p.mb-1').contains("Disability Benefits (DLA/PIP/AA)")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Disability Benefits (DLA/PIP/AA) Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Disability Benefits (DLA/PIP/AA)', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Carer's Allowance*************
      cy.contains("Carer's Allowance").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(12);
      
      cy.get('div.col-3 p.mb-1').contains("Carer's Allowance")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Carer's Allowance Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type("Carer's Allowance", { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Local Housing Allowance / Housing Benefit*************
      cy.contains("Local Housing Allowance / Housing Benefit").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(13);
      
      cy.get('div.col-3 p.mb-1').contains("Local Housing Allowance / Housing Benefit")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Local Housing Allowance / Housing Benefit Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Local Housing Allowance / Housing Benefit', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Council Tax Support*************
      cy.contains("Council Tax Support").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(14);
      
      cy.get('div.col-3 p.mb-1').contains("Council Tax Support")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Council Tax Support Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Council Tax Support', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Other Benefits (eg. Maternity Benefits))*************
      cy.contains("Other Benefits (eg. Maternity Benefits)").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(15);
      
      cy.get('div.col-3 p.mb-1').contains("Other Benefits (eg. Maternity Benefits)")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Other Benefits (eg. Maternity Benefits) Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Benefits / Tax Credits (eg. Maternity Benefits)', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      
      //Pensions Section
      cy.contains('h4', 'Pensions') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
      
      
      //State Pensions*************
      cy.contains("State Pensions").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(16);
      
      cy.get('div.col-3 p.mb-1').contains("State Pensions")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "State Pensions Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('State Pensions', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Private or Work Pensions*************
      cy.contains("Private or Work Pensions").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(17);
      
      cy.get('div.col-3 p.mb-1').contains("Private or Work Pensions")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Private or Work Pensions Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Private or Work Pensions', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Pension Credit*************
      cy.contains("Pension Credit").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(18);
      
      cy.get('div.col-3 p.mb-1').contains("Pension Credit")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Pension Credit Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Pension Credit', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Other Pensions*************
      cy.contains("Other Pensions").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(19);
      
      cy.get('div.col-3 p.mb-1').contains("Other Pensions")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Other Pensions Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Pensions', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Other Income
      cy.contains('h4', 'Other Income') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
      
      //Maintenance or Child Support***************

     //cy.contains('h4', 'Other Income').closest('.section.mb-4.pb-2') // Scope to "Other Income" section

    // Click on the "Maintenance or Child Support" field inside "Other Income"
     cy.contains("Maintenance or Child Support").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(9);    

    /*cy.get('div.col-3 p.mb-1').contains("Maintenance or Child Support")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Maintenance or Child Support Note').should('exist').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Maintenance or Child Support', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
    .find('.modal-footer .btn.btn-primary') // Find save button 
    .click();*/
      
      //Boarders or Lodgers*************
     cy.contains("Boarders or Lodgers").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(21);
      
      cy.get('div.col-3 p.mb-1').contains("Boarders or Lodgers")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Boarders or Lodgers Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Boarders or Lodgers', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Non-Dependants' Contributions*************
      cy.contains("Non-Dependants' Contributions").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(22);
      
      cy.get('div.col-3 p.mb-1').contains("Non-Dependants' Contributions")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Non-Dependants' Contributions Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type("Non-Dependants' Contributions", { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      //Student Loans & Grants*************
      cy.contains("Student Loans & Grants").closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(23);
      
      cy.get('div.col-3 p.mb-1').contains("Student Loans & Grants")
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Student Loans & Grants Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Student Loans & Grants', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click();
      
      
      //Other Income*************
      cy.contains('p', 'Other Income').closest('.row.gx-2.align-items-start').find('div.col-4 input.currency-input').type(24);
      
      cy.get('div.col-3 p.mb-1').contains('p', 'Other Income')
      .closest('div.card-body.pb-2').find('p.mb-0.text-primary.mt-3.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', "Other Income Note").should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Income', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button
          .click(); 
      
      //Next-----------
      
      /*cy.contains('Income') // Replace with the actual tab name
        .closest('div.row.gx-2.align-items-center.bg-white.shadow-sm') // Move up to the correct tab container
      cy.contains('Next').closest('div.col div.col-3 button.btn.btn-outline-secondary.float-end.px-4.btn-bottom-font') // Find the Next button inside this tab
        .click();*/

       cy.wait(1000);
      
          
          
    
    
            //To click on Assets tab and open House or Flat section and accordion
            cy.contains('Assets').scrollIntoView().click();
            cy.wait(1000)
          
            cy.contains('h4', 'House or Flat') // Find heading
            .closest('.row.align-items-center') // Move up to accordion container
            .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
            .should('be.visible') // Ensure it's visible
            .click({ force: true }); // Click to expand
          
            //Total Value of Property(ies)***********************
          
            cy.contains('Total Value of Property(ies)').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(1000);
          
              cy.get('div.col-5 p.mb-1').contains('Total Value of Property(ies)')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Total Value of Property(ies) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Total Value of Property(ies)', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
            //Mortgage Outstanding***********************
          
            cy.contains('Mortgage Outstanding').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(100);
          
            cy.get('div.col-5 p.mb-1').contains('Mortgage Outstanding')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Mortgage Outstanding Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Mortgage Outstanding', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
            //Secured Loan(s) Outstanding***********************
          
            cy.contains('Secured Loan(s) Outstanding').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(50);
          
            cy.get('div.col-5 p.mb-1').contains('Secured Loan(s) Outstanding')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Secured Loan(s) Outstanding Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Secured Loan(s) Outstanding', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
           //Other Assets
            cy.contains('h4', 'Other Assets') // Find heading
            .closest('.row.align-items-center') // Move up to accordion container
            .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
            .should('be.visible') // Ensure it's visible
            .click({ force: true }); // Click to expand
          
            //Value of Vehicle(s)***********************
          
            cy.contains('Value of Vehicle(s)').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(30);
          
            cy.get('div.col-5 p.mb-1').contains('Value of Vehicle(s)')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Value of Vehicle(s) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Value of Vehicle(s)', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
            //Asset Savings***********************
          
            cy.contains('Asset Savings').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(20);
          
            cy.get('div.col-5 p.mb-1').contains('Asset Savings')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Asset Savings Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Asset Savings', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
            //Other Assets***********************
          
            cy.contains('.row.mb-3', 'Other Assets').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(10);
          
            cy.get('div.col-5 p.mb-1').contains('Other Assets')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Other Assets Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Assets', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();
          
           //Savings
           cy.contains('h4', 'Savings') // Find heading
           .closest('.row.align-items-center') // Move up to accordion container
           .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
           .should('be.visible') // Ensure it's visible
           .click({ force: true }); // Click to expand
          
            //Monthly saving amount***********************
          
            cy.contains('Monthly saving amount').closest('div.card-body.pb-2')
            .find('div.col-5 input.currency-input').type(10);
          
            cy.get('div.col-5 p.mb-1').contains('Monthly saving amount')
            .closest('div.card-body.pb-2').find('p.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
            cy.get('div.modal-header').contains('h1', 'Monthly saving amount Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Savings', { force: true })
            cy.wait(1000)
            cy.get('.modal.show')
            .find('.modal-footer .btn.btn-primary') // Find save button
            .click();

            cy.wait(1000);
          
         
            //To click on Fixed Expenses tab and open Earnings section and accordions
            cy.contains('Fixed Expenses').scrollIntoView().click();
            cy.wait(1000)
        
    
             cy.contains('h4', 'Home and Contents') // Find heading
            .closest('.row.align-items-center') // Move up to accordion container
            .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
            .should('be.visible') // Ensure it's visible
            .click({ force: true }); // Click to expand
            
    //Rent field***************
        cy.contains('h4', 'Home and Contents').closest('.section.mb-4.pb-2')
    .within(() => {
        // Click on the "Rent" field inside "Home and Contents"
        cy.contains("Rent").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(1);
        cy.get('div.col-3 p.mb-1').contains("Rent")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
    })
    
    cy.get('div.modal-header').contains('h1', 'Rent Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Rent', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Ground Rent & Service Charges(Factor fees if you live in Scotland) field***************
    
    cy.contains("Ground Rent & Service Charges(Factor fees if you live in Scotland)").closest('div.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(2);
    
    cy.get('div.col-3 p.mb-1').contains("Ground Rent & Service Charges(Factor fees if you live in Scotland)")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Ground Rent & Service Charges(Factor fees if you live in Scotland) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Ground Rent & Service Charges(Factor fees if you live in Scotland)', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Mortgage field***************
    
    cy.get('div.col-3 p.mb-1').contains("Mortgage").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(3);
    
    cy.get('div.col-3 p.mb-1').contains("Mortgage")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Mortgage Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Mortgage', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Mortgage Endowment field***************
    
    cy.contains("Mortgage Endowment").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(4);
    
    cy.get('div.col-3 p.mb-1').contains("Mortgage Endowment")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Mortgage Endowment Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Mortgage Endowment', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Secured Loans field***************
    
    cy.contains("Secured Loans").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(5);
    
    cy.get('div.col-3 p.mb-1').contains("Secured Loans")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Secured Loans Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Secured Loans', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Council Tax / Rates field***************
    
    cy.contains("Council Tax / Rates").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(6);
    
    cy.get('div.col-3 p.mb-1').contains("Council Tax / Rates")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Council Tax / Rates Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Council Tax / Rates', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Appliances & Furniture Rental field***************
    
    cy.contains("Appliances & Furniture Rental").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(7);
    
    cy.get('div.col-3 p.mb-1').contains("Appliances & Furniture Rental")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Appliances & Furniture Rental Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Appliances & Furniture Rental', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //TV Licence field***************
    
    cy.contains("TV Licence").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(8);
    
    cy.get('div.col-3 p.mb-1').contains("TV Licence")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'TV Licence Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('TV Licence', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other Costs field***************
    
    cy.contains('h4', 'Home and Contents').closest('.section.mb-4.pb-2') // Scope to "School Costs" section
      .within(() => {
        // Click on the "Other Costs" field inside "Home and Contents"
        cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(9);
    })
    
    cy.get('div.col-3 p.mb-1').contains("Other Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('exist').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Utilities Section
        cy.contains('h4', 'Utilities') // Find heading
        .closest('.row.align-items-center') // Move up to accordion container
        .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
        .should('be.visible') // Ensure it's visible
        .click({ force: true }); // Click to expand
    
    //Gas field***************
    
    cy.contains("Gas").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(10);
    
    cy.contains('Gas Supplier').closest('div.row.mt-4.gx-2').find('select.form-select.selector-border-rounded').select('Utilita Energy') // To select dropdown
    
    cy.get('div.col-3 p.mb-1').contains("Gas")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Gas Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Gas', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Electricity field***************
    
    cy.contains("Electricity").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(11);
    
    cy.contains('Electricity Supplier').closest('div.row.mt-4.gx-2').find('select.form-select.selector-border-rounded').select('Scottish Power') // To select dropdown
    
    cy.get('div.col-3 p.mb-1').contains("Electricity")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Electricity Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Electricity', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other costs(including Coal, Oil, Calor gas etc.) field***************
    
    cy.contains("Other costs(including Coal, Oil, Calor gas etc.)").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(12);
    
    cy.get('div.col-3 p.mb-1').contains("Other costs(including Coal, Oil, Calor gas etc.)")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Other costs(including Coal, Oil, Calor gas etc.) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other costs(including Coal, Oil, Calor gas etc.)', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other Expenditure field***************
    
    cy.contains("Other Expenditure").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(13);
    
    cy.get('div.col-3 p.mb-1').contains("Other Expenditure")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Other Expenditure Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Expenditure', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
      //Water Section
      cy.contains('h4', 'Water') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Water supply field***************
    
    cy.contains("Water supply").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(14);
    
    cy.get('div.col-3 p.mb-1').contains("Water supply")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Water supply Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Water supply', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Water waste field***************
    
    cy.contains("Water waste").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(15);
    
    cy.get('div.col-3 p.mb-1').contains("Water waste")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Water waste Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Water waste', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
      //Care and Health Costs Section
      cy.contains('h4', 'Care and Health Costs') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Childcare Costs field***************
    
    cy.contains("Childcare Costs").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(16);
    
    cy.get('div.col-3 p.mb-1').contains("Childcare Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Childcare Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Childcare Costs', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Adultcare Costs field***************
    
    cy.contains("Adultcare Costs").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(17);
    
    cy.get('div.col-3 p.mb-1').contains("Adultcare Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Adultcare Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Adultcare Costs', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Child Maintenance or Child Support field***************
    
    cy.contains("Child Maintenance or Child Support").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(18);
    
    cy.get('div.col-3 p.mb-1').contains("Child Maintenance or Child Support")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Child Maintenance or Child Support Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Child Maintenance or Child Support', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Prescriptions and Medicines field***************
    
    cy.contains("Prescriptions and Medicines").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(19);
    
    cy.get('div.col-3 p.mb-1').contains("Prescriptions and Medicines")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Prescriptions and Medicines Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Prescriptions and Medicines', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    
    //Dentistry and Opticians field***************
    
    cy.contains("Dentistry and Opticians").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(20);
    
    cy.get('div.col-3 p.mb-1').contains("Dentistry and Opticians")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Dentistry and Opticians Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Dentistry and Opticians', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other Costs field***************
    cy.contains('h4', 'Care and Health Costs').closest('.section.mb-4.pb-2') // Scope to "School Costs" section
      .within(() => {
        // Click on the "Other Costs" field inside "Care and Health Costs"
        cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(21);
        cy.get('div.col-3 p.mb-1').contains("Other Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
    })
    
    cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
      
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    
      //Transport and Travel Section
      cy.contains('h4', 'Transport and Travel') // Find heading
      .closest('.section.mb-4.pb-2') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Public Transport(eg. Work, School, Shopping) field***************
    
    cy.contains("Public Transport(eg. Work, School, Shopping)").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(22);
    
    cy.get('div.col-3 p.mb-1').contains("Public Transport(eg. Work, School, Shopping)")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Public Transport(eg. Work, School, Shopping) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Public Transport(eg. Work, School, Shopping)', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Hire Purchase / Conditional Sale Vehicle field***************
    
    cy.contains("Hire Purchase / Conditional Sale Vehicle").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(23);
    
    cy.get('div.col-3 p.mb-1').contains("Hire Purchase / Conditional Sale Vehicle")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Hire Purchase / Conditional Sale Vehicle Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Hire Purchase / Conditional Sale Vehicle', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Car Insurance field***************
    
    cy.contains("Car Insurance").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(24);
    
    cy.get('div.col-3 p.mb-1').contains("Car Insurance")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Car Insurance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Car Insurance', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Road Tax field***************
    
    cy.contains("Road Tax").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(25);
    
    cy.get('div.col-3 p.mb-1').contains("Road Tax")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Road Tax Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Road Tax', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //MOT and Ongoing Maintenance field***************
    
    cy.contains("MOT and Ongoing Maintenance").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(26);
    
    cy.get('div.col-3 p.mb-1').contains("MOT and Ongoing Maintenance")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'MOT and Ongoing Maintenance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('MOT and Ongoing Maintenance', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Breakdown Cover field***************
    
    cy.contains("Breakdown Cover").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(27);
    
    cy.get('div.col-3 p.mb-1').contains("Breakdown Cover")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Breakdown Cover Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Breakdown Cover', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Fuel, Parking and Toll road Charges field***************
    
    cy.contains("Fuel, Parking and Toll road Charges").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(28);
    
    cy.get('div.col-3 p.mb-1').contains("Fuel, Parking and Toll road Charges")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Fuel, Parking and Toll road Charges Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Fuel, Parking and Toll road Charges', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other Costs( Including Taxis) field***************
    
    cy.contains("Other Costs( Including Taxis)").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(29);
    
    cy.get('div.col-3 p.mb-1').contains("Other Costs( Including Taxis)")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Other Costs( Including Taxis) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs( Including Taxis)', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
      //School Costs Section
      cy.contains('h4', 'School Costs') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //School Uniform field***************
    
    cy.contains("School Uniform").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(30);
    
    cy.get('div.col-3 p.mb-1').contains("School Uniform")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'School Uniform Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('School Uniform', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //After-School clubs and school trips field***************
    
    cy.contains("After-School clubs and school trips").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(31);
    
    cy.get('div.col-3 p.mb-1').contains("After-School clubs and school trips")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'After-School clubs and school trips Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('After-School clubs and school trips', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other Costs field***************
    cy.contains('h4', 'School Costs').closest('.section.mb-4.pb-2') // Scope to "School Costs" section
      .within(() => {
        // Click on the "Other Costs" field inside "School Costs"
        cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(32);  
        cy.get('div.col-3 p.mb-1').contains("Other Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
    })
    cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
      
    
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
      //Pensions and Insurances Section
      cy.contains('h4', 'Pensions and Insurances') // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Pension Payments field***************
    
    cy.contains("Pension Payments").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(33);
    
    cy.get('div.col-3 p.mb-1').contains("Pension Payments")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Pension Payments Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Pension Payments', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Life Insurance field***************
    
    cy.contains("Life Insurance").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(34);
    
    cy.get('div.col-3 p.mb-1').contains("Life Insurance")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Life Insurance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Life Insurance', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Mortgage Payment Protection Insurance field***************
    
    cy.contains("Mortgage Payment Protection Insurance").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(35);
    
    cy.get('div.col-3 p.mb-1').contains("Mortgage Payment Protection Insurance")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Mortgage Payment Protection Insurance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Mortgage Payment Protection Insurance', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Building & Contents Insurance field***************
    
    cy.contains("Building & Contents Insurance").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(36);
    
    cy.get('div.col-3 p.mb-1').contains("Building & Contents Insurance")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Building & Contents Insurance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Building & Contents Insurance', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Health Insurance(medical or accident or dental) field***************
    
    cy.contains("Health Insurance(medical or accident or dental)").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(37);
    
    cy.get('div.col-3 p.mb-1').contains("Health Insurance(medical or accident or dental)")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Health Insurance(medical or accident or dental) Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Health Insurance(medical or accident or dental)', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    
    //Other Costs field***************
    cy.contains('h4', 'Pensions and Insurances').closest('.section.mb-4.pb-2') // Scope to "School Costs" section
      .within(() => {
        // Click on the "Other Costs" field inside "School Costs"
        cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(38);  
        cy.get('div.col-3 p.mb-1').contains("Other Costs")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
    })
    cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true });
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
      //Professional Costs Section
      cy.contains('h4', 'Professional Costs').scrollIntoView() // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Professional Courses field***************
    
    cy.contains("Professional Courses").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(39);
    
    cy.get('div.col-3 p.mb-1').contains("Professional Courses")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Professional Courses Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Professional Courses', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Union Fees field***************
    
    cy.contains("Union Fees").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(40);
    
    cy.get('div.col-3 p.mb-1').contains("Union Fees")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Union Fees Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Union Fees', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Professional Fees field***************
    
    cy.contains("Professional Fees").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(41);
    
    cy.get('div.col-3 p.mb-1').contains("Professional Fees")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Professional Fees Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Professional Fees', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();
    
    //Other field***************
    
    cy.get('.section.mb-4.pb-2') // Select all sections
      .eq(7) // Select the 8th section (Professional Costs)
      .contains('Other');
      cy.get(':nth-child(8) > [style=""] > :nth-child(4) > .card > .card-body > .mb-3 > .col-4 > [data-bs-toggle="tooltip"] > .amount-input-wrapper > .currency-input') // Locate the 4th field
      .type('44', { force: true });
    
    //cy.get('[style=""] > :nth-child(4) > .rounded > .pb-2 > .mb-3 > .col-4 > [data-bs-toggle="tooltip"] > .input-group > .form-control').type('44', { force: true }); // Enter value
    
    // Step 2: Click on "Add Notes"
    cy.get('.section.mb-4.pb-2') // Select all sections
      .eq(7) // Select the 8th section (Professional Costs)
      .contains('Other');
      cy.get(':nth-child(8) > [style=""] > :nth-child(4) > .rounded > .pb-2 > .mb-0 > .pointer')
      .click({ force: true });
    
    // Step 3: Enter text in the modal
    cy.get('.modal-header').contains('h1', 'Other Note') // Confirm modal is open
      .should('be.visible')
      .closest('div.modal-content')
      .find('textarea.form-control') // Find the textarea
      .type('Other', { force: true });
    
    // Step 4: Click Save
    cy.get('.modal.show')
      .find('.modal-footer .btn.btn-primary') // Locate Save button
      .click();
    
    
      //Other Essential Costs Section
    
      cy.contains('h4', 'Other Essential Costs').scrollIntoView() // Find heading
      .closest('.row.align-items-center') // Move up to accordion container
      .find('i.fa-solid.pointer.fa-angle-down') // Find expand/collapse icon
      .should('be.visible') // Ensure it's visible
      .click({ force: true }); // Click to expand
    
    //Other Expense field***************
    
    cy.contains("Other Expense").closest('.card-body.pb-2')
    .find('div.col-4 input.currency-input').type(43);
    
    cy.get('div.col-3 p.mb-1').contains("Other Expense")
    .closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
    cy.get('div.modal-header').contains('h1', 'Other Expense Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Expense', { force: true })
    cy.wait(1000)
    cy.get('.modal.show')
        .find('.modal-footer .btn.btn-primary') // Find save button 
        .click();

        cy.wait(1000);
    
        //To click on Flexible Expenses tab and open Earnings section and accordions
        cy.contains('Flexible Expenses').scrollIntoView().click();
        cy.wait(1000)

//Communications and Leisure section*
        cy.contains('Communications and Leisure')
        .closest('div.row.align-items-center')
        .find('i.fa-solid.pointer.fa-angle-down')
        .should('be.visible')
        .click({force: true})

//Landline, Internet, TV Package field*************
       cy.contains('Landline, Internet, TV Package').closest('div.item.mb-4').find('input.currency-input').type(1);

      cy.get('p.mb-1').contains('Landline Supplier').parent().next().find('.form-select.selector-border-rounded.mb-2').select('Talk Talk');
      cy.get('p.mb-1').contains('Broadband Supplier').parent().next().find('.form-select.selector-border-rounded').select('Three');

      cy.get('div.col-3 p.mb-1').contains("Landline, Internet, TV Package").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Landline, Internet, TV Package Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Landline, Internet, TV Package', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();


//Mobile Phone field*************
       cy.contains('Mobile Phone').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(2);
       cy.contains('Mobile Supplier').closest('.gx-2.row.mt-4').find('select.form-select.selector-border-rounded.mb-2').select('Lebara');

       cy.get('div.col-3 p.mb-1').contains("Mobile Phone").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Mobile Phone Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Mobile Phone', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();

//Hobbies Leisure & Sport field*************
cy.contains('Hobbies Leisure & Sport').parents('.row.mb-3.align-items-center.gx-2').find('input.currency-input').first().clear().type('3');

cy.contains('How much of this includes gambling spending?').parents('.row.mb-3.align-items-center.gx-2').find('input.currency-input').first().clear().type('3');


cy.get('div.col-3 p.mb-1').contains("Hobbies Leisure & Sport").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Hobbies Leisure & Sport Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Hobbies Leisure & Sport', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();

 //Gifts field*************
cy.contains('Gifts').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(4);

cy.get('div.col-3 p.mb-1').contains("Gifts").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Gifts Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Gifts', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();

 //Pocket Money field*************
 cy.contains('Pocket Money').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(5);

 cy.get('div.col-3 p.mb-1').contains("Pocket Money").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Pocket Money Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Pocket Money', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();

 //Newspapers, Magazines, Stationary and Postage field*************
 cy.contains('Newspapers, Magazines, Stationary and Postage').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(6);

 cy.get('div.col-3 p.mb-1').contains("Newspapers, Magazines, Stationary and Postage").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
      cy.get('div.modal-header').contains('h1', 'Newspapers, Magazines, Stationary and Postage Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Newspapers, Magazines, Stationary and Postage', { force: true })
      cy.wait(1000)
      cy.get('.modal.show')
          .find('.modal-footer .btn.btn-primary') // Find save button 
          .click();


//Other Costs field***************
cy.contains('h4', 'Communications and Leisure').closest('.section.mb-4.pb-2') // Scope to "Communications and Leisure" section
  .within(() => {
    // Click on the "Other Costs" field inside "Communications and Leisure"
    cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(7);
    cy.get('div.col-3 p.mb-1').contains("Other Costs")
.closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
})

cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
  
cy.wait(1000)
cy.get('.modal.show')
    .find('.modal-footer .btn.btn-primary') // Find save button 
    .click();

//Food and Housekeeping*
cy.contains('Food and Housekeeping')
.closest('div.row.align-items-center')
.find('i.fa-solid.pointer.fa-angle-down')
.should('be.visible')
.click({force: true})

 //Groceries field*************
 cy.contains('Groceries').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(8);

 cy.get('div.col-3 p.mb-1').contains("Groceries").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Groceries Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Groceries', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Nappies & Baby Items field*************
 cy.contains('Nappies & Baby Items').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(9);

 cy.get('div.col-3 p.mb-1').contains("Nappies & Baby Items").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Nappies & Baby Items Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Nappies & Baby Items', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //School Meals and Meals at Work field*************
 cy.contains('School Meals and Meals at Work').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(10);

 cy.get('div.col-3 p.mb-1').contains("School Meals and Meals at Work").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'School Meals and Meals at Work Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('School Meals and Meals at Work', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Laundry & Dry Cleaning field*************
 cy.contains('Laundry & Dry Cleaning').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(11);

 cy.get('div.col-3 p.mb-1').contains("Laundry & Dry Cleaning").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Laundry & Dry Cleaning Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Laundry & Dry Cleaning', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Alcohol field*************
 cy.contains('Alcohol').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(12);

 cy.get('div.col-3 p.mb-1').contains("Alcohol").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Alcohol Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Alcohol', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Smoking Products field*************
 cy.contains('Smoking Products').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(13);

 cy.get('div.col-3 p.mb-1').contains("Smoking Products").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Smoking Products Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Smoking Products', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Vet Bills & Pet Insurance field*************
 cy.contains('Vet Bills & Pet Insurance').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(14);

 cy.get('div.col-3 p.mb-1').contains("Vet Bills & Pet Insurance").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Vet Bills & Pet Insurance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Vet Bills & Pet Insurance', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //House Repairs and Maintenance field*************
 cy.contains('House Repairs and Maintenance').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(15);

 cy.get('div.col-3 p.mb-1').contains("House Repairs and Maintenance").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'House Repairs and Maintenance Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('House Repairs and Maintenance', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();


//Other costs field***************
cy.contains('h4', 'Food and Housekeeping').closest('.section.mb-4.pb-2') // Scope to "Food and Housekeeping" section
  .within(() => {
    // Click on the "Other Costs" field inside "Food and Housekeeping"
    cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(16);
    cy.get('div.col-3 p.mb-1').contains("Other Costs")
.closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
})

cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
  
cy.wait(1000)
cy.get('.modal.show')
    .find('.modal-footer .btn.btn-primary') // Find save button 
    .click();

//Personal Costs*
cy.contains('Personal Costs')
.closest('div.row.align-items-center')
.find('i.fa-solid.pointer.fa-angle-down')
.should('be.visible')
.click({force: true})

 //Clothing & Footwear*************
 cy.contains('Clothing & Footwear').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(17);

 cy.get('div.col-3 p.mb-1').contains("Clothing & Footwear").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Clothing & Footwear Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Clothing & Footwear', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Hairdressing*************
 cy.contains('Hairdressing').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(18);

 cy.get('div.col-3 p.mb-1').contains("Hairdressing").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Hairdressing Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Hairdressing', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

 //Toiletries*************
 cy.contains('Toiletries').closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(19);

 cy.get('div.col-3 p.mb-1').contains("Toiletries").closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).click({ force: true });
 cy.get('div.modal-header').contains('h1', 'Toiletries Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Toiletries', { force: true })
 cy.wait(1000)
 cy.get('.modal.show')
     .find('.modal-footer .btn.btn-primary') // Find save button 
     .click();

//Other costs field***************
cy.contains('h4', 'Personal Costs').closest('.section.mb-4.pb-2') // Scope to "Personal Costs" section
  .within(() => {
    // Click on the "Other Costs" field inside "Personal Costs"
    cy.contains("Other Costs").closest('.card-body.pb-2').find('div.col-4 input.currency-input').type(20);
    cy.get('div.col-3 p.mb-1').contains("Other Costs")
.closest('div.card-body.pb-2').find('.mb-0.text-primary.text-primary').children().eq(0).should('be.visible').scrollIntoView().click({ force: true });
})

cy.get('div.modal-header').contains('h1', 'Other Costs Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Other Costs', { force: true })
  
cy.wait(1000)
cy.get('.modal.show')
    .find('.modal-footer .btn.btn-primary') // Find save button 
    .click();

    cy.wait(1000);



    cy.contains('Debts').scrollIntoView().click();

    cy.contains('Debt Administration Fee')
    .closest('div.row.align-items-center')
    .find('i.fa-solid.pointer.fa-angle-down')
    .should('be.visible')
    .click({force: true})

//Debt Administration Fee field*************
cy.contains('Debt Administration Fee').get('#myTooltips > .amount-input-wrapper > .currency-input').type(100);

cy.get('[style=""] > .card > .card-body > .mb-0 > .pointer').click({ force: true });
cy.get('div.modal-header').contains('h1', 'Debts Note').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Debt Administration Fee', { force: true })
cy.wait(1000)
cy.get('.modal.show')
    .find('.modal-footer .btn.btn-primary') // Find save button 
    .click();
 
//Priority Debts************
    cy.get('div.section button').eq(0).click();
    cy.wait(3000);
    cy.get('div.col-3 select').eq(0).select('Dual Fuel Arrears');
    cy.get('#scroll-to__PdDebt-creditor-0').type('DCA1');
    cy.contains('Amount Owed').get('[style=""] > :nth-child(1) > .col-12 > .rounded > :nth-child(1) > :nth-child(1) > :nth-child(3) > .amount-input-wrapper > .debt-input').type('10000');
    cy.get('[style=""] > :nth-child(1) > .col-12 > .rounded > :nth-child(1) > :nth-child(1) > :nth-child(4) > .amount-input-wrapper > .debt-input').type('1000');
 
    cy.get('div.col h4.fw-bold.mb-3').contains("Priority Debts").closest('div.section').find('div.col p.mb-0.text-primary').children().eq(0).click({ force: true });
  cy.get('div.modal-header').contains('h1', 'Notes').should('be.visible').closest('div.modal-content').find('textarea.form-control').type('Priority debt', { force: true })
  cy.wait(1000)
  cy.get('.modal.show')
      .find('.modal-footer .btn.btn-primary') // Find save button 
      .click();

      cy.wait(1000);



    
  /*  cy.contains('Documents').scrollIntoView().click();

    // Trigger the file input using the Add Document button
      cy.get('button:contains("Add Document")').click(); 

    // Upload the first file
      cy.get('#fileupload').attachFile('c:\Users\Zeba\Pictures\bank name missing in transactions.png');
      cy.wait(5000);
      //cy.contains('td', '115048.png').should('exist');

    // Upload the second file
    cy.get('#fileupload').attachFile('Screenshot 2025-03-26 074901.png');
    cy.wait(5000);
    cy.contains('td', '074901.png').should('exist');

    // Upload the Third file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-22 173728.png');
    cy.wait(5000);
    cy.contains('td', '173728.png').should('exist');

    // upload invalid format file
    cy.get('#fileupload').attachFile('MicrosoftTeams-image.png');
    cy.wait(1000);
    cy.contains('Invalid file format. You can not upload the file formats other than PDF, PNG, JPG and a JPEG.').should('exist');

    // Upload the fourth file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-22 174240.png');
    cy.wait(5000);
    cy.contains('td', '174240.png').should('exist');

    // Upload the fifth file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-30 103727.png');
    cy.wait(5000);
    cy.contains('td', '103727.png').should('exist');

    // Upload the sixth file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-30 104225.png');
    cy.wait(5000);
    cy.contains('td', '104225.png').should('exist');

    // Upload the seventh file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-30 123247.png');
    cy.wait(5000);
    cy.contains('td', '123247.png').should('exist');

    // Upload the eighth file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-30 132651.png');
    cy.wait(5000);
    cy.contains('td', '132651.png').should('exist');

    // Upload the nineth file
    cy.get('#fileupload').attachFile('Screenshot 2025-01-30 161705.png');
    cy.wait(5000);
    cy.contains('td', '161705.png').should('exist');

    // Upload the tenth file
    cy.get('#fileupload').attachFile('Screenshot 2025-03-26 074901.png');
    cy.wait(5000);
    cy.contains('td', '074901.png').should('exist');

    //Upload eleventh file
    cy.get('#fileupload').attachFile('Screenshot 2025-03-26 074901.png');
    cy.wait(1000);
    cy.contains('You can not upload more than 10 documents').should('be.visible');

      // Ensure the dialog loses focus 
      //cy.get('.close-button-selector').click(); 

})*/
})})
    