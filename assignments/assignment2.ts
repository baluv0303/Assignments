function evaluateLoanEligibility(
    customerName: string,
    creditScore: number,
    income: number,
    isEmployed: boolean,
    debtToIncomeRatio: number
): void {
    if (creditScore > 750) {
        console.log("You have great credit score and loan is automatically approved");
    } else if (creditScore >= 650) {
        console.log("additional checks are performed to know the eligibility");
        if (income > 50000) {
            if (isEmployed) {
                if (debtToIncomeRatio < 40) {
                    console.log("User meets all requirement and eligible for loan");
                } else {
                    console.log("User debtToIncomeRatio not sufficient for loan eligibility");
                }
            } else {
                console.log("User is not employed : not eligible for loan");
            }
        } else {
            console.log("Income is less to consider for loan");
        }
    } else {
        console.log("Credit score is below 650, the loan is denied");
    }
}

evaluateLoanEligibility(
    "John Doe",      // customerName
    700,             // creditScore
    55000.0,         // income
    false,           // isEmployed
    39.0             // debtToIncomeRatio
);