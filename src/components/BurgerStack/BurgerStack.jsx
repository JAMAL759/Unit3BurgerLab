// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = ({Burger}) => {
    return (
        <>
        <ul>
        {Burger.map((element) => (
            <li> {element} </li>
        ))}
    </ul>
        </>
    )
    
};
  
  export default BurgerStack;