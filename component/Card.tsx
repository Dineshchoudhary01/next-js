type Cardprops = {
    title: string;
    description: string;
}

export default function Card({title,description}: Cardprops){
    return (
         <div>
            <h1>hello my name is dinesh!</h1>
            <h1>{title}</h1>
            <p>{description}</p>
         </div>
    )
}