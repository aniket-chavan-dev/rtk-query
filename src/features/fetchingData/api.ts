//dummy todos
const URL : string = "https://jsonplaceholder.typicode.com/todos";

interface todosResponse {
    userId : number;
    id : number;
    title : string;
    completed : boolean
}

export async function fethedTodos() : Promise<todosResponse[]>  {
    const response = await fetch(URL);
    if(response.status !== 200) {
        throw new Error("Something went Wrong");
    }
    const data = response.json();
    return data;
}

