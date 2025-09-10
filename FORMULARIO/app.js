    const contenedor= document.getElementById ("contenedor");
    const formulario= document.createElement ("form");

    //Creacion Del Label
    const labelnombre= document.createElement("label");
    labelnombre.textContent= "Nombre";
    //Creacion Del Input
    const inputnombre= document.createElement ("input");
    inputnombre.type="text";
    inputnombre.name="Nombre";
    inputnombre.placeholder="Escribe tu nombre";

    //creacion del correo
    const labelemail =document.createElement ("label")
    labelemail.textContent="Email"

    const inputemail= document.createElement ("input")
    inputemail.type = "email";
    inputemail.name= "email";
    inputemail.placeholder= "Escribe Tu Email";
    //Creacion De Campo Numerico
    const labelnumber=document.createElement("label");
    labelnumber.textContent="Contacto";

    const number=document.createElement("input")
    number.type="Number";
    number.name="numero";
    number.placeholder="Ingresa Tu Numero";
    //Creacion De Boton
    const btn= document.createElement("button")
    btn.type="submit"
    btn.textContent="Enviar"
    btn.style.cursor= "pointer";
    btn.style.borderColor="gray";

    labelnombre.appendChild (inputnombre);
    labelemail.appendChild(inputemail);

    formulario.style.border="solid";
    formulario.style.borderRadius="50px";
    formulario.style.width="90%";
    formulario.style.height="300px";
    formulario.style.textAlign="center";

    formulario.appendChild (labelnombre);
    formulario.appendChild(document.createElement("br"));
    contenedor.appendChild(formulario);
    formulario.appendChild(document.createElement("br"));
    formulario.appendChild(labelemail);
    formulario.appendChild(document.createElement("br"));
    formulario.appendChild(document.createElement("br"));
    formulario.appendChild(labelnumber);
    formulario.appendChild(number);
    formulario.appendChild(document.createElement("br"));
    formulario.appendChild(document.createElement("br"));
    formulario.appendChild(btn);

    btn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("registrado");
    });
