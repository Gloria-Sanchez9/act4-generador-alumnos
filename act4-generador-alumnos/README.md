#Generador de Alumnos 
ACT. 4 BASES DE DATOS 
Alumna: Gloria Jesús Sánchez López

#Intro
Este readme es para documentar la actividad y para poder comprender mejor lo que se esta haciendo y en el proceso de explicar resolver mis dudas.


#Explicación 
Este trabajo consiste en crear un sistema, en este caso una pagina web, que genere registros de alumnos de manera aleaotria (el formato de como son los registros vienen en el sql), pueden ser de 1 registro hasta 50000 registros. La parte clave es que estos regitros se pueden imprimir en 4 diferentes tipos de archivos y se pueden guardar. 

#Que hace el usuario
- El usuario selecciona cuantos registros quiere generar.
- Despues selecciona el tipo de archivo de su preferencia:
    - SQL MySQL/MariaDB
    - Postgresql
    - CSV
    - JSON
- Da click en generar y se muestran esos registros en pantalla. 
- Al final, puede guardar ese archivo. 

#Contenido
Esta carpeta cuenta con 4 archivos (html, css, javascript, sql): 
- generador.html: esta es la estructura de la pagina web como titulos, texto, botones, etc. 

- sistema_alumnos.sql : aqui esta la creacion de la tabla en donde se ponen los registros, aqui entran las especificaciones y validaciones, para asi poder tener un formato uniforme y evitar errores o diferencias. 

- estilo.css : este practicamente es el que le da estilo a la pagina como los colores, tipo de letra, tamaños, sombra de los botones y contenedor.

- functios.js: se pudiera decir que aqui es donde sucede la mayor parte, ya que aqui primero se agregan los valores de los nombres y apellidos (listas) para de ahi elegir de manera random. Tambien aqui estan las 6 funciones que hacen que esto funcione, vaya la redundancia :): 

    - generar (): aqui esta un switch en donde se ponen los 4 tipos de archivo en modo de opcion y se manda a llamar a la funcion que corresponda al archivo seleccionado. (en el html se tiene un valor para cada opcion, y ese valor esta asociado con cada case del switch).

    - generarSQL(): aqui van instrucciones, ya que sql es para que una base de datos lo ejecute. 
        - genera un INSERT compatible con la tabla sql.
        - la cantidad de registros que selecciona el usuario, se convierte a numero. 
        - el FOR se repite segun la cantidad de registros.
        - se generan datos random, selecciona un apellidomexicano, un appelidocolombiano, un nombreargentino y posiblemente selecciona un nombreeua. 
        - y ya se construye el INSERT, para que eso sea la salida. 
        - comillas simples, NULL sin comillas y termina con ;

    - generarSQLpostgresql(): es casi igual al SQL porque el INSERT es compatible con los dos. 

    - generarCSV(): aqui ya cambia el formato porque el archivo CSV solo tiene datos, osea puro texto. 
        - aqui los datos estan separados por comas.
        - no se usa INSERT (eso es una instruccion), no comillas y cada fila termina con un salto de linea. 
    
    - generarJSON(): tambien cambia. 
        - se crea un arreglo.
        - dentro del FOR en cada iteracion, hace un alumnos.push, eso crea un objeto nuevo, lo agrega al final del arreglo, siempre con una misma estructura pero con diferentes valores.
        - el arreglo se convierte JSON hasta en la ultima linea (salida = JSON.stringify(alumnos, null, 4);)
        - aqui se usaron llaves y objetos. 

    - guardarArchivo(): crea un archivo descargable.
        - Dependiendo de la relacion con el valor en el html y en switch, se le pone nombre y se muestra un mensaje. 

#NOTA 
SQL : insertar en mysql
postgres: insertar en postgressql
CSV: excel o importar
JSON : APIs 