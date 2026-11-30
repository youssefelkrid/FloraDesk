export async function getdata() {
    try {
        let response = await fetch('./DATA/plants.json');

        if (!response.ok) {
            throw new Error("Erreur lors du chargement");
        }

        let data = await response.json();

        console.log(data);
        localStorage.setItem("data" ,JSON.stringify(data) )

        return data;

    } catch (error) {
        console.log(error);
    }
}
