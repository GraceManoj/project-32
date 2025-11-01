current_balance_el=document.getElementById("current_balance");
entered_amount_el=document.getElementById("entered_amount");
credit_btn=document.getElementById("credit_btn");
debit_btn=document.getElementById("debit_btn");
//Credit button functionality
credit_btn.addEventListener("click",()=>{
    let account_balance=parseInt(current_balance_el.innerText);
    let entered_amount=parseInt(entered_amount_el.value);
    if(isNaN(entered_amount)||entered_amount<=0){
        alert("Please enter a valid amount");
        return;
    }
    account_balance=parseInt(current_balance_el.innerText)+parseInt(entered_amount_el.value);
    current_balance_el.innerText=account_balance;
});
//Debit button functionality
debit_btn.addEventListener("click",()=>{
    let account_balance = (current_balance_el.innerText);
    let entered_amount = (entered_amount_el.value);
    if(isNaN(entered_amount)||entered_amount<=0){
        alert("Please enter valid amount");
        return;
    }
    if(entered_amount>account_balance){
        alert("Insufficient balance!");
        return;
    }
    account_balance = parseInt(current_balance_el.innerText) - parseInt(entered_amount_el.value);
    current_balance_el.innerText=account_balance
});