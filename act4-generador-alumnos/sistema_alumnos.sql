CREATE TABLE IF NOT EXISTS alumnos (
    expediente INTEGER NOT NULL UNIQUE CHECK (LENGTH(expediente) = 9 AND expediente > 0), 
    app1 VARCHAR (255) NOT NULL CHECK (LENGTH(TRIM(app1))> 0),
    app2 VARCHAR(255) CHECK (app2 IS NULL OR LENGTH(TRIM(app2))>0),
    nombres VARCHAR(255) NOT NULL CHECK (LENGTH(TRIM(nombres))>0),
    correo VARCHAR(255) NOT NULL UNIQUE CHECK (correo=CONCAT("a",expediente,"@unison.mx"))
);

--Trigger: Es un evento que sucede antes o despues de un INSERT, DELETE. Es para limpiar datos, proteger datos, organizacion. 
--El siguiente TRIGGER elimina los espacios en blanco en la primera columna antes de hacer el insert
DELIMITER $$

CREATE TRIGGER bi_alumnos_app1
BEFORE INSERT ON alumnos
FOR EACH ROW
BEGIN 
    SET NEW.app1 = TRIM(NEW.app1);
END$$

DELIMITER ;
--224214592

--Pruebas de integridad

-- expediente no puede ser null
INSERT INTO alumnos VALUES (null, "Abril" , "Garcia", "Jose Humberto", "jose.abril@unison.mx"); 
-- expediente no puede ser 0
INSERT INTO alumnos VALUES (0, "Abril" , "Garcia", "Jose Humberto", "jose.abril@unison.mx");
--expediente no puede ser negativo 
INSERT INTO alumnos VALUES (-224214592, "Abril" , "Garcia", "Jose Humberto", "jose.abril@unison.mx");
--expediente correcto
INSERT INTO alumnos VALUES (224214592, "Abril" , "Garcia", "Jose Humberto", "jose.abril@unison.mx");
--app1 no puede estar vacio
INSERT INTO alumnos VALUES (224214590, " " , "Garcia", "Jose Humberto", "jose.abril1@unison.mx");
--app1 incorrecto,  solo aparecera vacio
INSERT INTO alumnos VALUES (224214599, "       " , "Garcia", "Jose Humberto", "jose.abril2@unison.mx");
--app1 incorrecto, aparecerá con espacios
INSERT INTO alumnos VALUES (224214598, "       a            " , "Garcia", "Jose Humberto", "jose.abril3@unison.mx");
--app2 mal
INSERT INTO alumnos VALUES (224214593, "Abril" , NULL, "Jose Humberto", "jose.abril13@unison.mx");
INSERT INTO alumnos VALUES (224214597, "Abril" , "     ", "Jose Humberto", "jose.abril14@unison.mx");
INSERT INTO alumnos VALUES (224214529, "Abril" , "García", "Jose Humberto", "jose.abril15@unison.mx");
INSERT INTO alumnos VALUES (224214546, "Abril" , "     ", "Jose Humberto", "jose.abril16@unison.mx");


