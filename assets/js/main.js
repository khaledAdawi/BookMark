const inputs = Array.from(document.querySelectorAll(".form-control"));
const bookMarkForm = document.querySelector(".bookMarkForm");
let sites = JSON.parse(localStorage.getItem("sites")) || [];
const removeAllBtn = document.querySelector(".removeAll");
const searchInput = document.querySelector(".search-input");
const addBtn = document.querySelector(".add");
const updateBtn = document.querySelector(".update");

const validateSiteName = ()=>{

    const regex = /^[A-Z][a-zA-Z]{2,}$/;
    if(!regex.test(inputs[0].value)){
        inputs[0].classList.remove('is-valid');
        inputs[0].classList.add('is-invalid');
        return false;
    }
    else{
        inputs[0].classList.remove('is-invalid');
        inputs[0].classList.add('is-valid');
        return true;
    }
}

inputs[0].addEventListener("input",validateSiteName);

const validateURL = ()=>{
    const regex = /^https?:\/\/(?:www\.)?[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+(?::\d{1,5})?(?:\/[^\s]*)?$/;
    if(!regex.test(inputs[1].value)){
        inputs[1].classList.remove('is-valid');
        inputs[1].classList.add('is-invalid');
        return false;
    }
    else{
        inputs[1].classList.remove('is-invalid');
        inputs[1].classList.add('is-valid');
        return true;
    }
}
inputs[1].addEventListener("input",validateURL);

const validateEmail = ()=>{
    const regex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if(!regex.test(inputs[2].value)){
        inputs[2].classList.remove('is-valid');
        inputs[2].classList.add('is-invalid');
        return false;
    }
    else{
        inputs[2].classList.remove('is-invalid');
        inputs[2].classList.add('is-valid');
        return true;
    }
}
inputs[2].addEventListener("input",validateEmail);

const validatePass = ()=>{
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    if(!regex.test(inputs[3].value)){
        inputs[3].classList.remove('is-valid');
        inputs[3].classList.add('is-invalid');
        return false;
    }
    else{
        inputs[3].classList.remove('is-invalid');
        inputs[3].classList.add('is-valid');
        return true;
    }
}
inputs[3].addEventListener("input",validatePass);


bookMarkForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    let isValid = true;
    if(!validateSiteName() || !validateURL() || !validateEmail() || !validatePass()){
        isValid = false;
    }
    if(isValid == false)
        return;
    
    const site = {
        siteName : inputs[0].value,
        siteURL : inputs[1].value,
        userEmail : inputs[2].value,
        userPass : inputs[3].value

    }
    sites.push(site);
    console.log(sites);

    localStorage.setItem("sites",JSON.stringify(sites));
    bookMarkForm.reset();
    displaySites(sites);
    
});

const displaySites = (arr)=>{

    const result = arr.map( (site,index)=>{
        return `<tr>
        <td>${index}</td>
        <td>${site.siteName}</td>
        <td>${site.siteURL}</td>
        <td>${site.userEmail}</td>
        <td>${site.userPass}</td>
        <td><button class="btn btn-outline-warning" onclick="editBookMark(${index})">Edit</button></td>
        <td><button class="btn btn-outline-danger" onclick="removeBookMark(${index})" >Remove</button></td>
        </tr>`
    }).join(' ');

    document.querySelector(".sites-data").innerHTML = result;
};
displaySites(sites);


removeAllBtn.addEventListener('click',()=>{
    localStorage.removeItem("sites");
    sites = [];
    displaySites(sites);
});

const removeBookMark = (index)=>{
    sites.splice(index,1);
    localStorage.setItem("sites",JSON.stringify(sites));
    displaySites(sites);
}

searchInput.addEventListener("input", () => {
    const filterText = searchInput.value.toLowerCase();
    const filterdSites = sites.filter((site) => {
        return site.siteName.toLowerCase().includes(filterText);
    })
    displaySites(filterdSites);

});

let editIndex = null;

const editBookMark = (index) => {
    const site = sites[index];
    inputs[0].value = site.siteName;
    inputs[1].value = site.siteURL;
    inputs[2].value = site.userEmail;
    inputs[3].value = site.userPass;

    editIndex = index;
    addBtn.classList.add("d-none");    
    updateBtn.classList.remove("d-none"); 
};

updateBtn.addEventListener("click", () => {

    if (editIndex === null) return;
    if (!validateSiteName() || !validateURL() || !validateEmail() || !validatePass()) return;

    const site = {
        siteName: inputs[0].value,
        siteURL: inputs[1].value,
        userEmail: inputs[2].value,
        userPass: inputs[3].value
    };

    sites[editIndex] = site;
    localStorage.setItem("sites", JSON.stringify(sites));
    bookMarkForm.reset();
    displaySites(sites);

    editIndex = null;
    updateBtn.classList.add("d-none");  
    addBtn.classList.remove("d-none"); 
});