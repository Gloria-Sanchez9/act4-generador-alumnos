var salida= "";
 
const apellidosMexicoYucatan = [
    "Canul", "Chan", "Pech", "Cauich", "Tun",
    "May", "Uc", "Ek", "Chi", "Pool",
    "Pat", "Yam", "Cetz", "Cupul", "Canche",
    "Koh", "Balam", "Xool", "Uicab", "Chuc",
    "Cetina", "Chay", "Cocom", "Dzul", "Ceh",
    "Couoh", "Cime", "Kantun", "Canto", "Catzin",
    "Chable", "Chulim", "Cituk", "Coba", "Cohuo",
    "Escalante", "Gamboa", "Góngora", "Gutiérrez", "Hau",
    "Heredia", "Hoil", "Iuit", "Jiménez", "Kanté",
    "Koyoc", "Kumul", "Lara", "Leyva", "López",
    "Maas", "Madera", "Maldonado", "Medina", "Mex",
    "Mijangos", "Mukul", "Nah", "Noh", "Novelo",
    "Ortiz", "Paredes", "Peraza", "Polanco", "Poot",
    "Quintal", "Ramírez", "Rejón", "Rivera", "Sabido",
    "Salazar", "Salinas", "Sánchez", "Santos", "Sosa",
    "Sulub", "Tec", "Tejero", "Tinoco", "Toledo",
    "Tuz", "Ucán", "Uitz", "Valencia", "Vargas",
    "Vázquez", "Vera", "Xiu", "Yah", "Yam",
    "Yoh", "Zapata", "Zavala", "Chalé", "Canché",
    "Chin", "Dzib", "Dzoy", "Euán", "Kú"
];
const apellidosColombianos = [
    "NULL", "Rodríguez", "Martínez", "Hernández", "López",
    "González", "Pérez", "Sánchez", "Ramírez", "Torres",
    "Flores", "Rivera", "Gómez", "Díaz", "Morales",
    "Vargas", "Castro", "Ortiz", "Romero", "Suárez",
    "Álvarez", "Herrera", "Medina", "Rojas", "Silva",
    "Mendoza", "Castillo", "Jiménez", "Ruiz", "Cruz",
    "Moreno", "Muñoz", "Gutiérrez", "Valencia", "Arango",
    "Ospina", "Restrepo", "Montoya", "Salazar", "Giraldo",
    "Cardona", "Cárdenas", "Parra", "Correa", "Quintero",
    "Vélez", "Bermúdez", "Aguilar", "Márquez", "Navarro",
    "Pineda", "Acosta", "Gallego", "Buitrago", "Escobar",
    "Henao", "Mejía", "Zapata", "Osorio", "Peña",
    "Cabrera", "Fajardo", "Franco", "Sierra", "Reyes",
    "Arias", "León", "Cano", "Trujillo", "Lozano",
    "Valderrama", "Campos", "Villamizar", "Benítez", "Tovar",
    "Amaya", "Castaño", "Carvajal", "Rincón", "Sarmiento",
    "Chacón", "Cortés", "Duque", "Naranjo", "Cuellar",
    "Pardo", "Soto", "Solano", "Barrios", "Cadavid",
    "Londoño", "Bolaños", "Guerrero", "Tapia", "Villalba"
];
const nombresArgentinos = [
    "Mateo", "Benjamín", "Bautista", "Santiago", "Thiago",
    "Joaquín", "Valentino", "Tomás", "Felipe", "Juan",
    "Franco", "Lautaro", "Ramiro", "Ignacio", "Lucas",
    "Martín", "Facundo", "Nicolás", "Agustín", "Bruno",
    "Emiliano", "Máximo", "Alejandro", "Federico", "Leandro",
    "Guido", "Gonzalo", "Rodrigo", "Iván", "Axel",
    "Dylan", "Simón", "Tobías", "Alan", "Enzo",
    "Nahuel", "Ulises", "Ezequiel", "Kevin", "Diego",
    "Sofía", "Martina", "Valentina", "Isabella", "Catalina",
    "Camila", "Victoria", "Lucía", "Mía", "Emilia",
    "Julieta", "Renata", "Malena", "Olivia", "Lola",
    "Alma", "Zoe", "Antonella", "Guadalupe", "Jazmín",
    "Milagros", "Brisa", "Aitana", "Carolina", "Bianca",
    "Abril", "Florencia", "Candela", "Agustina", "Morena",
    "Micaela", "Rocío", "Sol", "Clara", "Paula",
    "Luna", "Eva", "Josefina", "Macarena", "Camila",
    "Belén", "Daniela", "Luciana", "Ailén", "Kiara",
    "Tamara", "Cielo", "Noelia", "Magdalena", "Rafaela",
    "Thiara", "Guillermina", "Cecilia", "Vanesa", "Marina"
];
const nombresEUA = [
    "James", "John", "Robert", "Michael", "William",
    "David", "Richard", "Joseph", "Thomas", "Charles",
    "Christopher", "Daniel", "Matthew", "Anthony", "Mark",
    "Donald", "Steven", "Paul", "Andrew", "Joshua",
    "Kenneth", "Kevin", "Brian", "George", "Edward",
    "Ronald", "Timothy", "Jason", "Jeffrey", "Ryan",
    "Jacob", "Gary", "Nicholas", "Eric", "Jonathan",
    "Stephen", "Larry", "Justin", "Scott", "Brandon",
    "Benjamin", "Samuel", "Gregory", "Frank", "Alexander",
    "Raymond", "Patrick", "Jack", "Dennis", "Jerry",
    "Tyler", "Aaron", "Jose", "Adam", "Nathan",
    "Henry", "Douglas", "Zachary", "Peter", "Kyle",
    "Noah", "Ethan", "Jeremy", "Walter", "Christian",
    "Keith", "Austin", "Roger", "Terry", "Sean",
    "Gerald", "Carl", "Harold", "Dylan", "Jordan",
    "Jesse", "Bryan", "Lawrence", "Arthur", "Gabriel",
    "Bruce", "Logan", "Billy", "Joe", "Alan",
    "Juan", "Elijah", "Willie", "Albert", "Wayne",
    "Randy", "Vincent", "Mason", "Roy", "Ralph"
];

function generar() {
    var opcion = document.getElementById("opcion").value;
 
    switch (opcion) {
        case "1": generarSQL(); break;
        case "2": generarSQLpostgresql(); break;
        case "3": generarSQLCSV(); break;
        case "4": generarJSON(); break;
 
    }
 
}
 
function generarSQL() {
   salida = "INSERT INTO alumnos (expediente, app1, app2, nombres, correo) VALUES\n";

    var matricula = 224250000;
    var registros = parseInt(document.getElementById('registros').value);

    for (let i = 0; i < registros; i++) {

        let apellidoMex = apellidosMexicoYucatan[Math.floor(Math.random() * apellidosMexicoYucatan.length)];
        let apellidoColom = apellidosColombianos[Math.floor(Math.random() * apellidosColombianos.length)];

        let segundoApellido;
        if (apellidoColom === "NULL") {
            segundoApellido = "NULL";
        } else {
            segundoApellido = `'${apellidoColom}'`;
        }

        let nombre = nombresArgentinos[Math.floor(Math.random() * nombresArgentinos.length)];

        if (Math.random() < 0.5) {
            let nombreEUA = nombresEUA[Math.floor(Math.random() * nombresEUA.length)];
            nombre += ` ${nombreEUA}`;
        }

        salida += `(${matricula + i}, '${apellidoMex}', ${segundoApellido}, '${nombre}', 'a${matricula + i}@unison.mx')`;

        if (i < registros - 1) {
            salida += ",\n";
        }
    }

    salida += ";";

    document.getElementById("salida").textContent = salida;
}

function generarSQLpostgresql() {
 salida = "INSERT INTO alumnos (expediente, app1, app2, nombres, correo) VALUES\n";

    var matricula = 224250000;
    var registros = parseInt(document.getElementById('registros').value);

    for (let i = 0; i < registros; i++) {

        let apellidoMex = apellidosMexicoYucatan[Math.floor(Math.random() * apellidosMexicoYucatan.length)];
        let apellidoColom = apellidosColombianos[Math.floor(Math.random() * apellidosColombianos.length)];

        let segundoApellido;
        if (apellidoColom === "NULL") {
            segundoApellido = "NULL";
        } else {
            segundoApellido = `'${apellidoColom}'`;
        }

        let nombre = nombresArgentinos[Math.floor(Math.random() * nombresArgentinos.length)];

        if (Math.random() < 0.5) {
            let nombreEUA = nombresEUA[Math.floor(Math.random() * nombresEUA.length)];
            nombre += ` ${nombreEUA}`;
        }

        salida += `(${matricula + i}, '${apellidoMex}', ${segundoApellido}, '${nombre}', 'a${matricula + i}@unison.mx')`;

        if (i < registros - 1) {
            salida += ",\n";
        }
    }

    salida += ";";

    document.getElementById("salida").textContent = salida;
}
function generarSQLCSV() {
    salida = "matricula, apellido1, apellido2, nombre, correo\n";
    var matricula = 224250000;
    var nombre = "";
    var registros = 0;
    registros = parseInt(document.getElementById('registros').value);
    var nombreEUA = "";
    for (let i = 0; i < registros; i++) {
        let apellidoMex = apellidosMexicoYucatan[Math.floor(Math.random() * apellidosMexicoYucatan.length)];
        let apellidoColom = apellidosColombianos[Math.floor(Math.random() * apellidosColombianos.length)];
        let tieneSegundoNombre = Math.random() < 0.5;
        console.log(tieneSegundoNombre);
        let segundoApellido;
        if (apellidoColom === "NULL") {
            segundoApellido = "NULL";
        } else {
            segundoApellido = `${apellidoColom}`;
        }
        nombre = "";
        nombreEUA = "";
        if (tieneSegundoNombre == 0) {
            nombre = nombresArgentinos[Math.floor(Math.random() * nombresArgentinos.length)];
        } else {
            nombre = nombresArgentinos[Math.floor(Math.random() * nombresArgentinos.length)];
            nombreEUA = nombresEUA[Math.floor(Math.random() * nombresEUA.length)];
            nombre += ` ${nombreEUA}`;
        }
        salida += `${matricula + i},${apellidoMex},${segundoApellido},${nombre},a${matricula + i}@unison.mx\n`;
    }
    // salida = salida.slice(0, 0);
    document.getElementById("salida").innerHTML = salida;
}

function generarJSON() {
    var matricula = 224250000;
    var registros = parseInt(document.getElementById('registros').value);
    var alumnos = [];

    for (let i = 0; i < registros; i++) {

        let apellidoMex = apellidosMexicoYucatan[Math.floor(Math.random() * apellidosMexicoYucatan.length)];
        let apellidoColom = apellidosColombianos[Math.floor(Math.random() * apellidosColombianos.length)];
        let segundoApellido = apellidoColom === "NULL" ? null : apellidoColom;

        let nombre = nombresArgentinos[Math.floor(Math.random() * nombresArgentinos.length)];

        if (Math.random() < 0.5) {
            let nombreEUA = nombresEUA[Math.floor(Math.random() * nombresEUA.length)];
            nombre += " " + nombreEUA;
        }

        alumnos.push({
            matricula: matricula + i,
            apellido1: apellidoMex,
            apellido2: segundoApellido,
            nombre: nombre,
            correo: `a${matricula + i}@unison.mx`
        });
    }

    salida = JSON.stringify(alumnos, null, 4);
    document.getElementById("salida").textContent = salida;  
}
 
function guardarArchivo() {
        var var1 = document.createElement("a");
        //salida = salida.replaceAll("", "\r\n");
        var1.setAttribute("href","data:text/plain;charset=UTF-8," + encodeURIComponent(salida));
       
        var opcion = document.getElementById("opcion").value;
 
    switch (opcion) {
        case "1": var1.setAttribute("download", "sistema_escolar.sql");alert("Generando archivo SQL");break;
        case "2":var1.setAttribute("download", "sistema_escolar.sql");alert("Generando archivo Postgres");break;
        case "3":var1.setAttribute("download", "sistema_escolar.csv");alert("Generando archivo CSV");break;
        case "4":var1.setAttribute("download", "sistema_escolar.json");alert("Generando archivo JSON");break;
 
    }
        var1.style.display = "none";
        document.body.appendChild(var1);
        var1.click();
        document.body.removeChild(var1);
}