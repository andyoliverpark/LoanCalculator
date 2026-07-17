const buildLoanCalculationDocument = (body) => {
    const { loanAmount, annualRate, loanTerm, termUnit } = body; 

    const principal = Number(loanAmount);
    const apr = Number(annualRate); 
    const term = Number(loanTerm);

    if (!Number.isFinite(principal) || principal <= 0) {
        throw new Error('Principal Value must be a positive number!');
    }
    if (!Number.isFinite(apr) || apr <= 0) {
        throw new Error('APR must be a positive number!');
    }
    if (!Number.isFinite(term) || term <= 0) {
        throw new Error('Loan Term must NOT be negative!'); 
    }
    // IF termUnit is 'years' THEN multiply term input by 12
    // ELSE numMonths just gets term
    const numMonths = termUnit === 'years' ? term * 12 : term; 

    const monthlyRate = apr / 100 / 12; 
    // Split off exponential arthimetic early
    const factor = Math.pow(1 + monthlyRate, term);

    let monthlyPayment = 
        monthlyRate === 0 
            ? principal / term
            : (principal * term * factor) / (factor - 1); 
    
    let balance = principal; 
    let totalInterestPaid = 0; 

    // INITIALIZE amortization table
    const amort = [];

    for (let period = 1; period <= term; period++) {
        const interest = balance * monthlyRate; 
        const principalPaid = monthlyPayment - interest;
        balance -= principalPaid;
        totalInterestPaid += interest; 
        const actualPayment = principalPaid + interest; 

        amort.push({
            period,
            monthlyPayment: Number(actualPayment.toFixed(2)),
            principalPaid: Number(principalPaid.toFixed(2)),
            interestPaid: Number(interestPaid.toFixed(2)),
            totalInterestPaid: Number(totalInterestPaid.toFixed(2)),
            balance: Number((balance < 0 ? 0 : balance).toFixed(2))
        });
    }

    return {
        loanAmount: Number(principal.toFixed(2)),
        apr: Number(apr.toFixed(2)),
        loanTerm: term,
        monthlyPayment: Number(monthlyPayment.toFixed(2)),
        totalInterestPaid: Number(totalInterestPaid.toFixed(2)),
        totalCost: Number((principal + totalInterestPaid).toFixed(2)),
        amort,
        createdAt: new Date()
    };
};

module.exports = { buildLoanCalculationDocument };