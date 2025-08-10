// src/components/IngredientList/IngredientList.jsx

const IngredientList = ({Burger , func}) => {
return(


  <> 

{/* map over available ingredients here */}
            <ul>
                {Burger.map((element) =>
                    <li style={{ backgroundColor: element.color }}>
                        {element.name} <button onClick={() => func(element)}> add</button>
                    </li>
                )}
            </ul>

        </>

    )
};
  
  export default IngredientList;