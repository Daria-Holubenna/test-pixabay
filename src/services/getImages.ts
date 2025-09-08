import axios from "axios";

const API_KEY = "50295834-c918df4fa87d72bde5e1e5104";
interface GetImagesParams {
    name: string,
    pagination: number,
}

export default async function getImages({ name, pagination}: GetImagesParams) {
    const searchParams = new URLSearchParams({
        key: API_KEY,
        q: name,
        image_type: "photo",
        orientation: "horizontal",
        per_page: String(12),
        page: String(pagination),
    });
    const url = `https://pixabay.com/api/?${searchParams}`
    const {data} = await axios.get(url);
    console.log(data);
    
    return data;
    
}



