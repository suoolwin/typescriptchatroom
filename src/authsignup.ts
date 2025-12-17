import {Authorize} from "./Authorize"

const authObj = new Authorize();

// const singupform = document.querySelector("#signupform") as HTMLFormElement;

// const singupform = document.querySelector("#signupform") as HTMLFormElement | null;

const singupform = document.querySelector<HTMLFormElement>("#signupform");

if(!singupform){
    throw new Error("Signup form not found.");
}

// singupform.addEventListener("submit",(e:SubmitEvent)=>{
//     e.preventDefault();

//     const form = e.target as HTMLFormElement;

//     // const fullnameinput = form.fullname as HTMLInputElement;
//     // const emailinput = form.email as HTMLInputElement;
//     // const passwordinput = form.password as HTMLInputElement;

//     const fullnameinput = form.querySelector<HTMLInputElement>('input[name="fullname"]');
//     const emailinput = form.querySelector<HTMLInputElement>('input[name="email"]');
//     const passwordinput = form.querySelector<HTMLInputElement>('input[name="password"]');

//     if(!fullnameinput || !emailinput || !passwordinput){
//         throw new Error("One or more input fields are missing");
//     }
    
//     const fullname:string = fullnameinput.value.trim();
//     const email:string = emailinput.value.trim();
//     const password:string = passwordinput.value.trim();

//     if(!fullname || !email || !password){
//         alert("All fields are required");
//         return;
//     }

//     authObj.registerUser(fullname,email,password);
// });


// Method 2
singupform.addEventListener("submit",(e:SubmitEvent)=>{
    e.preventDefault();

    const form = e.target as HTMLFormElement;

    const formData = new FormData(form);

    const fullname = String(formData.get("fullname") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "").trim();


    if(!fullname || !email || !password){
        alert("All fields are required");
        return;
    }

    authObj.registerUser(fullname,email,password);
});