'use client';

function  submitExpense() {
    console.log('submitting Expense');
}

export default function ExpenseForm() {
    return (
        <div>
            <p>Input latest Expenses</p>
    <form name="expenseForm" action={submitExpense}  method="POST">  
        <label htmlFor="purchaseTitle">Purchase Title:
      <input type="text" name="Purchase Title" id="purchaseTitle" />
      </label>
      <label htmlFor="purchaseAmount">Purchase Amount:
      <input type="number" name="Purchase Amount" id="purchaseAmount" />
      </label>
      <label htmlFor="purchaseDate">Purchase Date:
      <input type="date" name="Purchase Date" id="purchaseDate" /></label>
      <label htmlFor="purchaseCategory">Purchase Category:
      <input type="text" name="Purchase Category" id="purchaseCategory" />
      </label>
      <button type="submit">Add Expense</button>
    </form>
        </div>
    )
}