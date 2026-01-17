
import { useQuery } from '@tanstack/react-query'
import { fethedTodos } from '../api'

function Todos() {

    const {isLoading,error,data: todoData} = useQuery({
        queryKey : ["todos"],
        queryFn : fethedTodos,
        staleTime : 1000000
    });

    if(isLoading) {
        return <h1>Loading...........</h1>
    }

    if(error) {
        return <h1 style={{color : "red"}}>Error : {error.message}</h1>
    }

  return (
    <div>
        <h1>Todos</h1>
        {
            todoData?.map((todo) => (
                <div key={todo.userId}>
                    <h1>
                        title : {todo.title}
                    </h1>
                    <h3>isCompleted : {`${todo.completed}`}</h3>
                </div>
            ))
        }
    </div>
  )
}

export default Todos