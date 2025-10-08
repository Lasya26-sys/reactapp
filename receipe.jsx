import Header from "./header";
import Info from "./info";
import Foot from "./foot";

export default function Receipe(data) {
  return (
    <div className="reciepecontainer">

     <header className="heading">
      <h2>{data.receipename}</h2>
      <p>{data.time}</p>
    </header>
    <section className="sect">
     <div>
       <p>{data.serving}</p>
      <p>{data.diffi} </p>
      <p>{data.type}</p>
     </div>
      <img className="image" src={data.image} alt="" />
      
    </section>
      <footer className="foot">
      <small> {data.owner}</small>
    </footer>
      
    </div>
  );
}
