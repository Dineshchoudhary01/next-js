import FilterUsers from "@/component/FilterUsers";

export default async function home(){
   
    const response = await fetch("http://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    return (
       <main>
        <h1>Hello from classroom</h1>
        <p>this is the home page of the application</p>
         <FilterUsers users={users}/>
       </main>
    )
}