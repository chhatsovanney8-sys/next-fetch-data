
const BaseUrl = process.env.NEXT_PUBLIC_API;

export async function fetchAllProduct(){
    const data = await fetch(`${BaseUrl}/api/v1/products`,{
        method : "GET",
        headers :{
            "content-type" : "application/json",
        },
    });
    const response = await data.json()
    return response;
}