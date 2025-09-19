export async  function apiGet(url){
    return fetch(url, {
        method: "GET",
        headers: {
            'reza':'atom'
        }
    });
}

export async  function apiPost(url){
    return fetch(url, {
        method: "POST",
        headers: {
            'reza':'atom'
        }
    });
}