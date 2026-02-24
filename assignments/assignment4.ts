const transactions: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

let totalCreditTranssactions: number =0;
let totalDebitTransactions: number =0;
let totalCreditedAmount: number = 0;
let totalDebitedAmount: number = 0;
let totalNumberOfSuspiciousTransactions: number = 0;
let totalAmountAvailbleInTheAccount: number = 0;

for(let amount of transactions){

    if(amount > 0){
        totalCreditTranssactions++;
        totalCreditedAmount += amount;

        if(amount > 10000){
            
        }
    }
}