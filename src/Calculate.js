import React from "react";
export function Calculate(expenses)
{
      return expenses.reduce((sum,item)=> sum+(item.amount), 0)   
}
