/*
================================================
 JavaScript Practical Exam — ATM System
 Rules:
 - Plain JavaScript only (no libraries)
 - Do NOT change the given object structure
 - Use console.log for output
 - Code must run without errors
================================================
*/

// ===============================
// GIVEN DATA (DO NOT MODIFY)
// ===============================
const atmAccount = {
    owner: "Nugo Natroshvili",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

// ===============================
// TASK 1 — AUTHENTICATION
// ===============================
// Write authenticate(account, enteredPin)
//
// Rules:
// - If account is locked → return false
// - If PIN correct → reset failedAttempts, return true
// - If PIN incorrect → increase failedAttempts
// - Lock account after 3 failed attempts

function authenticate(account, enteredPin) {
    if (account.isLocked) return false;

    if (account.pin == enteredPin) {
        account.failedAttempts = 0;
        return true;
    }

    account.failedAttempts++;

    if (account.failedAttempts == 3) account.isLocked = true;

    return false;
}

// ===============================
// TASK 2 — CHECK BALANCE
// ===============================
// Write checkBalance(account)
// Return current balance

function checkBalance(account) {
    return account.balance;
}

// ===============================
// TASK 3 — DEPOSIT MONEY
// ===============================
// Write deposit(account, amount)
//
// Rules:
// - amount must be positive number
// - update balance
// - store transaction:
//   { type: "DEPOSIT", amount: <amount> }
// - return updated balance

function deposit(account, amount) {
    if (amount <= 0) return 0;

    account.balance += amount;
    account.transactions.push({ type: 'DEPOSIT', amount: amount });

    return account.balance;
}

// ===============================
// TASK 4 — WITHDRAW MONEY
// ===============================
// Write withdraw(account, amount)
//
// Rules:
// - amount must be positive
// - cannot withdraw more than balance
// - cannot exceed dailyLimit (sum of withdrawals per day)
// - update balance
// - store transaction:
//   { type: "WITHDRAW", amount: <amount> }
// - if invalid → return "Transaction failed"

function withdraw(account, amount) {
    let withdrawals = account.transactions.filter((e) => e.type == "WITHDRAW"); // assuming all saved transactions are for this specific day
    let sum = amount;
    for (e of withdrawals) {
        sum += e.amount;
    }

    if (amount <= 0 || amount > account.balance || sum > account.dailyLimit) return "Transaction failed";

    account.balance -= amount;
    account.transactions.push({ type: 'WITHDRAW', amount: amount });
}

// ===============================
// TASK 5 — DAILY LIMIT CALCULATION
// ===============================
// Write getTodayWithdrawTotal(account)
// Return total amount withdrawn today

function getTodayWithdrawTotal(account) {
    let withdrawals = account.transactions.filter((e) => e.type == "WITHDRAW"); // assuming all saved transactions are for this specific day
    let sum = 0;
    for (e of withdrawals) {
        sum += e.amount;
    }

    return sum;
}

// ===============================
// TASK 6 — TRANSACTION HISTORY
// ===============================
// Write printTransactions(account)
//
// Output format:
// 1. DEPOSIT: +200
// 2. WITHDRAW: -100

function printTransactions(account) {
    let output = "";
    for (let i = 0; i < account.transactions.length; i++) {
        output += `${i + 1}. ${account.transactions[i].type}: ${account.transactions[i].type == 'DEPOSIT' ? '+' : '-'}${account.transactions[i].amount}\n`;
    }
    return output;
}

// ===============================
// TASK 7 — LAST N TRANSACTIONS
// ===============================
// Write printLastTransactions(account, count)
//
// Print last <count> transactions
// If count > available, print all

function printLastTransactions(account, count) {
    let output = "";
    let transactions = account.transactions;
    let cnt = count > transactions.length ? transactions.length : count;

    for (let i = transactions.length - 1; i >= transactions.length - cnt; i--) {
        output += `${i + 1}. ${account.transactions[i].type}: ${account.transactions[i].type == 'DEPOSIT' ? '+' : '-'}${account.transactions[i].amount}\n`;
    }
    return output;
}

// ===============================
// TASK 8 — ATM FLOW
// ===============================
// Write atmMenu(account, pin)
//
// Flow example:
// - authenticate
// - show balance
// - deposit
// - withdraw
// - show balance
// - print transactions

function atmMenu(account, pin) {
    if (authenticate(account, pin)) {
        console.log('Welcome to atmMenu! Choose an option:\n- authenticate\n- show balance\n- deposit\n- withdraw\n- show balance\n- print transactions');
    }
}

// ===============================
// TEST AREA (DO NOT MODIFY)
// ===============================
atmMenu(atmAccount, 1234);





/// test ///

let testAccount = {
    owner: "Ika Irakli",
    pin: 1234,
    balance: 7777,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: [
        { type: 'DEPOSIT', amount: 500 },
        { type: 'DEPOSIT', amount: 100 },
        { type: 'WITHDRAW', amount: 500 },
        { type: 'DEPOSIT', amount: 100 },
        { type: 'WITHDRAW', amount: 100 },
    ]
}

console.log(authenticate(testAccount, 3234));
console.log(checkBalance(testAccount));
console.log(deposit(testAccount, 1000));
console.log(withdraw(testAccount, 100)); // failed -- withdraws > dailyLimit
console.log(getTodayWithdrawTotal(testAccount));
console.log(printTransactions(testAccount));
console.log(printLastTransactions(testAccount, 4));
console.log(printLastTransactions(testAccount, 12));
