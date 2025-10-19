import React from 'react'
 export default function CurrentDate (){
    const today = new Date();
    return (
        <h1><em>{today.toLocaleDateString()}</em></h1>
    )
 }