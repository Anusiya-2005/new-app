async function fetchBlog() {
    const entryId = "699e94f6f88362b4211e0bc1"; 
    const cmsUrl = "https://cms-repo-gog6hjru0-product-development2.vercel.app";

    const container = document.getElementById('blog-container');

    try {
        const res = await fetch(`${cmsUrl}/api/entries/${entryId}`);
        const data = await res.json();
        
        const content = data.data; 
        container.innerHTML = ""; 

        const titleText = content["Meta Title"] || "Untitled Blog";
        const titleArray = titleText.split(" ");
        const firstWord = titleArray[0];
        const restOfTitle = titleArray.slice(1).join(" ");
        
        container.innerHTML += `<h1><span>${firstWord}</span> ${restOfTitle}</h1>`;

        if (content["Blog Post Image"]) {
            const imgId = content["Blog Post Image"];
            const imgUrl = `https://drive.usercontent.google.com/download?id=${imgId}`;
            container.innerHTML += `<img src="${imgUrl}" alt="Blog Image">`;
        }

        if (content["para"]) {
             container.innerHTML += `<p>${content["para"].replace(/\n/g, '<br>')}</p>`;
        }

    } catch (error) {
        console.error("Error fetching blog:", error);
        container.innerHTML = "டேட்டா கொண்டு வருவதில் சிக்கல் ஏற்பட்டுள்ளது.";
    }
}

fetchBlog();
