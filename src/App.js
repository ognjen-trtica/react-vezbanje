// import logo from './logo.svg';
import './App.css';

// function App () {
//   return(
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>

//   );
// }

// function MyButton() {
//     return ( 
//       < button > I 'm button</button>
//     );
// }

//  function MyApp(){
//   return(
//     <div>
//       <h1>
//         Welcome to my app
//       </h1>

//         <MyButton/>


//     </div>
//   )
// }

// const user = {
//   name: 'Hedy Lammarr',
//   imageUrl :'https://tehnosfera.si/wp-content/uploads/2024/05/url-slike.jpg',
//   imageSize : 90,
  
// };

//  function Profile() {
//   return(
//     <>
//     <h1>{user.name}</h1>
//     <img 
//     className='avatar'
//     src={user.imageUrl} 
//     alt= {"Photo of"+ user.name} 
//     style={{
//       width : user.imageSize,
//       height : user.imageSize
//     }}

//     />
//     </>
//   );
// }

// export default Profile;

const person = {
  name : 'Radenko',
  surname : 'Salapura',
  imageUrl : 'https://tehnosfera.si/wp-content/uploads/2024/05/url-slike.jpg',
  imageSize : 90,
}

function Profile () {
  return(
<>
 {/* <h1>{person.name}{person.surname}</h1> da li moze ovako*/} 
 <h1>{person.name}</h1>
 <h1>{person.surname}</h1>
 <img 
 className='avatar'
 src={person.imageUrl}
 alt= {"Photo of" + person.name} 
 style={{
  height : person.imageSize,
  width : person.imageSize
 }}/>

</>
);
}

function MyButton (){
  return(
<div>
  <h1>Ovo je dugme za pokretanje</h1>
  <button>Pokreni</button>
</div>
  );
}

// export default function MyApp(){
// return(
//   <>
//   <Profile/>
//   <MyButton/>
//   </>
// );
// }

function MyApp(){
return(
  <>
   {/* <MyButton/>
  <Profile/>  birtan je raspored*/}
 <Profile/>
 <MyButton/>
  
  </>
);
}

export default MyApp; //da li moze ovako

// export default Profile; zasto ne moze ovako