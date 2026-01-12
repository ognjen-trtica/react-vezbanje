//Primer 1 (Duzi nacin)

// let content; promenljiva koja nema vrednost, da bi dobila kasnije
// if (isLoggedIn) { uslov ako je logovan
//     content = <AdminPanel/> spoji  ga
// }else{ako nije prebaci ga na formu
//     content = <LoginForm/>
// }
// return( ovde renderuje ali me to malo zbunjuje
//     <div>
//         {content}
//     </div>
// ) 

//primer 2 (Kraci nacin)

{/* <div>
    {isLoggedIn ? (
        <AdminPanel/>
 ) : (
    <LoginForn/>
 )
}
</div> */}


//Primer 3 (ako nam nije potreban else)
    // <div>
    //     {isLoggedIn && <AdminPanel}
    // </div>