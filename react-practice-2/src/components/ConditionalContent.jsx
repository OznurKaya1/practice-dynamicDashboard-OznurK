import React from 'react'
export default function ConditionalContent ({ isPremium }){
    return(
        <p>
    {isPremium 
    ? "Thank you for being a premium member" 
    : "Upgrade to premium to enjoy exclusive features!"}
    </p>
    );
}