    
function maxProfit(prices: number[]): number {
    if (prices.length === 0) return 0;

    let buy = prices[0];
    let maxProfit = 0;

    for(let i=0; i<prices.length; i++){
        if (prices[i] < buy){
            buy = prices[i];
        }
        else{
            const profit = prices[i] - buy;
            maxProfit = Math.max(maxProfit, profit);
        }

    }
    return maxProfit;
};

console.log(maxProfit([7,1,5,3,6,4])); // Output: 5
console.log(maxProfit([7,6,4,3,1]));   // Output: 0