/*
Exercise
Write countLow(stocks). It uses for...of to count how many stocks are below 20, and returns the count.
Print countLow([30, 12, 20, 5]). It should print 2.
On the last line, add console.log(count); using your counter's name. An error here is expected.
*/

const countLow = stocks => {
    let count = 0;
    for (const stock of stocks){
        if (stock < 20){
            count = count + 1;
        }
    }
    return count;
};

console.log(countLow([30, 12, 20, 5]));

const countHigh = (scores) => {
    let count = 0;
    for (const score of scores) {
        
        if (score > 50) {
            count = count + 1;
        }
    }
    return count;
};

console.log(countHigh([80, 30, 60]));
