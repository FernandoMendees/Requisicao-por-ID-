export async function searchForUser(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if (!response.ok){
            throw new Error(`Erro HTTP: ${response.status}`);
        }

    return response.json();
}
