import { createRoot } from "react-dom/client";

import "./index.css";
import Receipe from "./receipe";
const root = createRoot(document.getElementById("root"));

root.render(
  <>
    <header className="main">menu cards</header>
    <div className="parent">
      <Receipe
      receipename="masala chai"
    time= " prep time5 minutes | cook time : 10 minutes"
    serving="serves : 2 people"
    diffi="difficulty : easy"
    type="type : bevarage"
    image="https://www.cookclickndevour.com/wp-content/uploads/2018/10/ginger-tea-recipe-3.jpg"
    owner="tea by lasya"
     />
      <Receipe
       receipename="idly"
    time= " prep time 10 minutes | cook time : 20 minutes"
    serving="serves : 2 people"
    diffi="difficulty : easy"
    type="type : breakfast"
    image="https://i0.wp.com/www.chitrasfoodbook.com/wp-content/uploads/2018/12/Instant-Suji-idli.jpg?ssl=1"
    owner="idly by  dhamini " />
      <Receipe
       receipename="appam"
    time= " prep time 15 minutes | cook time : 30 minutes"
    serving="serves : 2 people"
    diffi="difficulty : easy"
    type="type : bevarage"
    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQec-rzOpt8ukFN3klQEfn0RjOfM8ApHt6v9Q&s"
    owner="appam by pavi" />
      <Receipe
       receipename="maggie"
    time= " prep time 10 minutes | cook time : 5 minutes"
    serving="serves : 3 people"
    diffi="difficulty : easy"
    type="type :  tiffin"
    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7eYZFCCayjxmk0S32MtXaK1zJrDiAPcrwlQ&s"
    owner="maggie by jyo" />
      <Receipe 
       receipename="dosa"
    time= " prep time 10 minutes | cook time : 2 minutes"
    serving="serves : 10 people"
    diffi="difficulty : easy"
    type="type : breakfast"
    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8Mu-pfh7Rb3kFFqkAs9BGl3KstjAFkb4A&s"
    owner="dosa by lahi"/>
      <Receipe
       receipename="upma"
    time= " prep time 10 minutes | cook time : 15 minutes"
    serving="serves : 2 people"
    diffi="difficulty : easy"
    type="type : breakfast"
    image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR62An25qATwuE83QS6U4uid1_fK5kigq9gMQ&s"
    owner="upma by sai" />
      
    </div>
  </>
);
