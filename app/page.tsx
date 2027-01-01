import ExpenseForm from './expenseForm';

function submitExpense() {
  console.log('submitting Expense');
}

export default function Home() {
  return (
   <>
    <h1>Welcome to Balance Book</h1>
    <ExpenseForm />
   </>
  );
}
