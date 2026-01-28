type APIType={
    userId:string,
    id:number,
    title:string,
    completed:boolean
}
async function apicallHandling():Promise<APIType>{
    const result = await fetch ('https://jsonplaceholder.typicode.com/todos/1')
   const data = await result.json();
   console.log(data);
   return data 
}

 apicallHandling().then((data:APIType)=>{
    console.log(data);
 })