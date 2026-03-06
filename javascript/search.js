//search box


function searchProduct(event)
{
    event.preventDefault();

    let searchValue = document.getElementById("searchBox").value.toLowerCase().trim();

    if(searchValue === "")
    {
        alert("Please enter a product name");
        return;
    }

    /* Product Search Redirect */

    if(searchValue.includes("dog"))
    {
        window.location.href = "../files/dog.html";
    }

    else if(searchValue.includes("cat"))
    {
        window.location.href = "../files/cat.html";
    }

    else if(searchValue.includes("small"))
    {
        window.location.href = "../files/smallpets.html";
    }

    else if(searchValue.includes("vet"))
    {
        window.location.href = "../files/consult.html";
    }

    else
    {
        alert("Product not found");
    }

}

