const proizvodi = [
    {title: 'Banana', isFrute : true, id : 1},
    {title: 'Jabuka', isFrute : true, id : 2},
    {title: 'Krastavac', isFrute : false, id : 3},
];

function SopingLista() {
const listaProizvoda = proizvodi.map(proizvod =>
    <li
    key={proizvod.id}
        style={{
            color : proizvod.isFrute ? 'blue' : 'darkgreen'
        }}
        >
        {proizvod.title}
    </li>
);

return(
    <ul>{listaProizvoda}</ul>
)
}

export default function lista() {
   return(
    <>
    <SopingLista/>
    </>
   )
}